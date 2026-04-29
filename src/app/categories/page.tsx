'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, BookOpen, Building2, Star, ChevronLeft } from 'lucide-react';
import { publishers, categories, formatPrice } from '@/lib/mockData';

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState<'categories' | 'publishers'>('categories');
  const [search, setSearch] = useState('');

  const filteredCategories = categories.filter(c => c.name.includes(search));
  const filteredPublishers = publishers.filter(p => p.name.includes(search));

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-4">

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-display text-4xl text-clay-light mb-2">
          استكشف <span className="gold-shimmer">المكتبات</span>
        </h1>
        <p className="text-clay-dark text-sm">تصفح حسب التصنيف أو اختر دار نشر مفضلة</p>
      </div>

      {/* Dual Tab */}
      <div className="flex gap-2 glass rounded-2xl p-1.5 max-w-sm mx-auto mb-8 border border-gold-border">
        <button
          onClick={() => setActiveTab('categories')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
            activeTab === 'categories' ? 'btn-gold shadow-gold-sm' : 'text-clay-dark hover:text-clay-light'
          }`}
        >
          <BookOpen size={16} />
          التصنيفات
        </button>
        <button
          onClick={() => setActiveTab('publishers')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
            activeTab === 'publishers' ? 'btn-gold shadow-gold-sm' : 'text-clay-dark hover:text-clay-light'
          }`}
        >
          <Building2 size={16} />
          المكتبات
        </button>
      </div>

      {/* Search */}
      <div className="max-w-lg mx-auto mb-8 relative">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={activeTab === 'categories' ? 'ابحث في التصنيفات...' : 'ابحث في المكتبات...'}
          className="input-nippur w-full rounded-2xl py-3 pr-4 pl-11 text-sm"
          style={{ direction: 'rtl' }}
        />
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-dim" />
      </div>

      {/* ===== CATEGORIES TAB ===== */}
      {activeTab === 'categories' && (
        <div className="animate-fadeUp">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredCategories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className="group relative rounded-3xl overflow-hidden cursor-pointer"
                style={{ height: i % 5 === 0 ? '260px' : '200px' }}
              >
                <img src={cat.image} alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                {/* Gold border on hover */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gold-antique/50 transition-all duration-300" />

                <div className="absolute bottom-0 p-4">
                  <span className="text-2xl block mb-1">{cat.icon}</span>
                  <h3 className="text-clay-light font-bold text-base">{cat.name}</h3>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-clay-dark text-xs">{cat.count.toLocaleString('ar')} كتاب</p>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 text-gold-antique text-xs">
                      تصفح <ChevronLeft size={10} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ===== PUBLISHERS TAB ===== */}
      {activeTab === 'publishers' && (
        <div className="animate-fadeUp">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPublishers.map((pub) => (
              <Link
                key={pub.id}
                href={`/categories/${pub.id}`}
                className="group card-nippur rounded-3xl overflow-hidden block"
              >
                {/* Banner */}
                <div className="relative h-36 overflow-hidden">
                  <img src={pub.banner} alt={pub.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  {pub.isSponsored && (
                    <div className="absolute top-3 left-3 bg-gold-gradient text-royal-black text-xs font-black px-2 py-0.5 rounded-full">
                      راعي ذهبي ✦
                    </div>
                  )}
                  {/* Publisher logo overlay */}
                  <div className="absolute bottom-3 right-4">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-gold-antique/60 shadow-gold-sm">
                      <img src={pub.logo} alt={pub.name} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-clay-light font-bold text-lg font-display">{pub.name}</h3>
                      <p className="text-clay-dark text-sm mt-0.5">{pub.description}</p>
                    </div>
                    <div className="flex items-center gap-1 glass-gold px-2 py-1 rounded-xl border border-gold-border flex-shrink-0">
                      <Star size={10} className="text-gold-antique fill-gold-antique" />
                      <span className="text-gold-antique text-xs font-bold">{pub.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-clay-dark text-xs">
                      📚 {pub.booksCount} كتاب متوفر
                    </span>
                    <span className="flex items-center gap-1 text-gold-antique text-sm font-semibold group-hover:gap-2 transition-all">
                      عرض الكتب <ChevronLeft size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
