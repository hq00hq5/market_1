'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Star, Bell, Gift } from 'lucide-react';
import { Book, formatPrice } from '@/lib/mockData';
import { useCart } from '@/context/CartContext';

interface BookCardProps {
  book: Book;
  size?: 'sm' | 'md' | 'lg';
}

export default function BookCard({ book, size = 'md' }: BookCardProps) {
  const { addToCart, lastAdded } = useCart();
  const [notified, setNotified] = useState(false);
  const isOutOfStock = book.stock === 0;
  const isJustAdded = lastAdded === book.id;

  const heights = { sm: 'h-52', md: 'h-64', lg: 'h-80' };
  const widths  = { sm: 'w-36', md: 'w-44', lg: 'w-52' };

  return (
    <div className={`relative group flex-shrink-0 ${widths[size]}`}>
      <Link href={`/book/${book.id}`} className="block">
        <div className={`relative ${heights[size]} rounded-2xl overflow-hidden card-nippur`}>
          {/* Cover Image */}
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Badges */}
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {book.isNew && (
              <span className="bg-gold-gradient text-royal-black text-xs font-black px-2 py-0.5 rounded-full shadow-gold-sm">
                جديد
              </span>
            )}
            {book.isBestseller && (
              <span className="glass-gold text-gold-antique text-xs font-bold px-2 py-0.5 rounded-full border border-gold-border">
                الأكثر مبيعاً
              </span>
            )}
          </div>

          {/* Discount */}
          {book.originalPrice && (
            <div className="absolute top-2 left-2 bg-red-600/90 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
              -{Math.round((1 - book.price / book.originalPrice) * 100)}%
            </div>
          )}

          {/* Rating */}
          <div className="absolute bottom-12 right-2 flex items-center gap-1 glass-dark rounded-xl px-2 py-0.5">
            <Star size={10} className="text-gold-antique fill-gold-antique" />
            <span className="text-gold-light text-xs font-bold">{book.rating}</span>
          </div>

          {/* Out of stock overlay */}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="glass-dark text-clay-light text-xs font-bold px-3 py-1.5 rounded-full border border-gold-border">
                نافد من المخزون
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="mt-2 px-1">
        <Link href={`/book/${book.id}`}>
          <h3 className="text-clay-light text-sm font-bold line-clamp-1 hover:text-gold-antique transition-colors">
            {book.title}
          </h3>
          <p className="text-clay-dark text-xs mt-0.5 line-clamp-1">{book.author}</p>
        </Link>

        <div className="flex items-center justify-between mt-2">
          <div>
            <span className="text-gold-antique font-black text-sm">{formatPrice(book.price)}</span>
            {book.originalPrice && (
              <span className="text-clay-dark text-xs line-through mr-1">
                {formatPrice(book.originalPrice)}
              </span>
            )}
          </div>

          {isOutOfStock ? (
            <button
              onClick={() => setNotified(true)}
              className={`p-1.5 rounded-xl transition-all duration-300 ${
                notified
                  ? 'bg-gold-antique text-royal-black'
                  : 'btn-outline-gold text-xs'
              }`}
              title="تنبيهني عند التوفر"
            >
              <Bell size={14} />
            </button>
          ) : (
            <button
              onClick={() => addToCart(book)}
              className={`p-1.5 rounded-xl transition-all duration-300 ${
                isJustAdded
                  ? 'bg-gold-antique text-royal-black scale-110'
                  : 'btn-outline-gold'
              }`}
              title="أضف إلى السلة"
            >
              <ShoppingCart size={14} className={isJustAdded ? 'text-royal-black' : 'text-gold-antique'} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
