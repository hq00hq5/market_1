'use client';

import React from 'react';
import Link from 'next/link';
import { Publisher } from '@/lib/mockData';

interface PublisherBadgeProps {
  publisher: Publisher;
  size?: 'sm' | 'md';
}

export default function PublisherBadge({ publisher, size = 'md' }: PublisherBadgeProps) {
  const dim = size === 'sm' ? 'w-12 h-12' : 'w-16 h-16';

  return (
    <Link href={`/categories/${publisher.id}`} className="flex flex-col items-center gap-2 flex-shrink-0 group">
      <div className={`${dim} rounded-2xl overflow-hidden relative`}
        style={{
          background: 'rgba(26,26,36,0.9)',
          border: publisher.isSponsored
            ? '2px solid rgba(201,168,76,0.6)'
            : '1px solid rgba(201,168,76,0.2)',
          boxShadow: publisher.isSponsored
            ? '0 0 16px rgba(201,168,76,0.3)'
            : '0 4px 16px rgba(0,0,0,0.4)',
          transition: 'all 0.3s',
        }}
      >
        <img
          src={publisher.logo}
          alt={publisher.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-400"
        />
        {publisher.isSponsored && (
          <div className="absolute bottom-0 left-0 right-0 bg-gold-antique/90 text-royal-black text-center text-[8px] font-black py-0.5">
            راعي
          </div>
        )}
      </div>
      <span className="text-clay-dark text-xs text-center max-w-[70px] leading-tight group-hover:text-gold-antique transition-colors line-clamp-2">
        {publisher.name}
      </span>
    </Link>
  );
}
