'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/mockData';

export default function FloatingCart() {
  const { totalItems, totalPrice, lastAdded } = useCart();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHidden, setIsHidden] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const cartRef = useRef<HTMLDivElement>(null);
  const dragMoved = useRef(false);

  // Shake on item add
  useEffect(() => {
    if (lastAdded) {
      setIsShaking(true);
      setIsHidden(false);
      setTimeout(() => setIsShaking(false), 500);
    }
  }, [lastAdded]);

  // Set initial position
  useEffect(() => {
    const padding = 24;
    setPosition({
      x: window.innerWidth - 80 - padding,
      y: window.innerHeight - 80 - padding,
    });
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    dragMoved.current = false;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  }, [position]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    dragMoved.current = false;
    setIsDragging(true);
    setDragStart({
      x: e.touches[0].clientX - position.x,
      y: e.touches[0].clientY - position.y,
    });
  }, [position]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      dragMoved.current = true;
      const cartW = 72, cartH = 72;
      const newX = Math.max(0, Math.min(window.innerWidth - cartW, e.clientX - dragStart.x));
      const newY = Math.max(60, Math.min(window.innerHeight - cartH, e.clientY - dragStart.y));
      setPosition({ x: newX, y: newY });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      dragMoved.current = true;
      const cartW = 72, cartH = 72;
      const newX = Math.max(0, Math.min(window.innerWidth - cartW, e.touches[0].clientX - dragStart.x));
      const newY = Math.max(60, Math.min(window.innerHeight - cartH, e.touches[0].clientY - dragStart.y));
      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!isDragging) return;
      setIsDragging(false);

      // Snap to edge if dragged close to left/right edge
      const threshold = 80;
      if (e.clientX < threshold || e.clientX > window.innerWidth - threshold) {
        setIsHidden(true);
      }
    };

    const handleTouchEnd = () => {
      setIsDragging(false);
      // Snap to edge if close to left or right
      const x = position.x;
      const threshold = 80;
      if (x < threshold || x > window.innerWidth - threshold - 80) {
        setIsHidden(true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, dragStart, position]);

  if (totalItems === 0) return null;

  // Hidden state — show arrow to restore
  if (isHidden) {
    return (
      <button
        onClick={() => setIsHidden(false)}
        className="fixed bottom-24 left-0 z-50 bg-gold-antique text-royal-black rounded-r-xl px-2 py-4 shadow-gold flex items-center gap-1 hover:px-3 transition-all duration-300"
        style={{ boxShadow: '4px 0 20px rgba(201,168,76,0.4)' }}
      >
        <ChevronLeft size={16} />
        <ShoppingBag size={14} />
        <span className="text-xs font-bold">{totalItems}</span>
      </button>
    );
  }

  return (
    <div
      ref={cartRef}
      style={{
        position: 'fixed',
        left: position.x,
        top: position.y,
        zIndex: 999,
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        transition: isDragging ? 'none' : 'box-shadow 0.3s',
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* Price tag above cart */}
      <div
        className="absolute -top-8 left-1/2 -translate-x-1/2 glass-gold rounded-xl px-2 py-0.5 text-gold-antique text-xs font-bold whitespace-nowrap border border-gold-border"
        style={{ pointerEvents: 'none' }}
      >
        {formatPrice(totalPrice)}
      </div>

      {/* Main cart button */}
      <Link
        href="/cart"
        onClick={e => { if (dragMoved.current) e.preventDefault(); }}
        className={`
          block w-16 h-16 rounded-full flex items-center justify-center
          relative overflow-visible
          ${isShaking ? 'animate-shake' : ''}
        `}
        style={{
          background: 'rgba(10,10,15,0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1.5px solid rgba(201,168,76,0.5)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 20px rgba(201,168,76,0.25), inset 0 1px 0 rgba(201,168,76,0.2)',
        }}
      >
        <ShoppingBag className="text-gold-antique" size={24} />

        {/* Badge */}
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-sm">
          <span className="text-royal-black text-xs font-black leading-none">{totalItems}</span>
        </div>

        {/* Glass reflection */}
        <div
          className="absolute top-1.5 left-1/2 -translate-x-1/2 w-8 h-1.5 rounded-full opacity-20"
          style={{ background: 'linear-gradient(90deg, transparent, white, transparent)' }}
        />
      </Link>

      {/* Drag hint pulse ring */}
      {!isDragging && (
        <div
          className="absolute inset-0 rounded-full border border-gold-antique animate-ping opacity-20"
          style={{ pointerEvents: 'none', animationDuration: '2s' }}
        />
      )}
    </div>
  );
}
