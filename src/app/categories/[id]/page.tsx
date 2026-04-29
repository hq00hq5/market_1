'use client';

import React, { useState, useMemo } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { Search, SlidersHorizontal, ArrowRight, Star, ChevronDown } from 'lucide-react';
import BookCard from '@/components/ui/BookCard';
import {
  categories, publishers, getBooksByCategory,
  getBooksByPublisher, books as allBooks
} from '@/lib/mockData';

export default function CategoryDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [showFilters, setShowFilters] = useState(false);

  // Determine if it's a category or publisher
  const category = categories.find(c => c.id === id);
  const publisher = publishers.find(p => p.id === id);

  if (!category && !publisher) return notFound();

  const name = category?.name ?? publisher?.name ?? '';
  const image = category?.image ?? publisher?.banner ?? '';
  const rawBooks = category
    ? getBooksByCategory(id)
    : publisher
    ? getBooksByPublisher(id)
    : [];

  // Fill with all books if section is small (demo mode)
  const sourceBooks = rawBooks.length >= 3 ? rawBooks : allBooks;

  const filteredBooks = useMemo(() => {
    let result = [...sourceBooks];
    if (search) result = result.filter(b =>
      b.title.includes(search) || b.author.includes(search)
    );
    result = result.filter(b => b.price >= priceRange[0] && b.price <= priceRange[1]);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') result.sort((a, b) => b.year - a.year);
    if (sortBy === 'reviews') result.sort((a, b) => b.reviews - a.reviews);
    return result;
  }, [sourceBooks, search, sortBy, priceRange]);

  return (
    <div className="pt-24 pb-16">

      {/* Hero Banner */}
      <div className="relative h-52 md:h-64 overflow-hidden mb-8">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-black via-black/60 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 max-w-7xl mx-auto">
          <Link href="/categories"
            className="flex items-center gap-1 text-clay-dark text-sm hover:text-gold-antique transition-colors mb-3 w-fit">
            <ArrowRight size={14} />
            العودة للأقسام
          </Link>
          <div className="flex items-end gap-4">
            <div>
              {category && <span className="text-3xl">{category.icon}</span>}
              <h1 className="font-display text-3xl md:text-4xl text-clay-light font-bold">
                {name}
              </h1>
              <p className="text-clay-dark text-sm mt-1">
                {filteredBooks.length} كتاب متوفر
              </p>
            </div>
            {publisher && (
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-gold-antique/60 shadow-gold mr-auto">
                <img src={publisher.logo} alt={publisher.name} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">

        {/* Search + Filter Bar */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={`ابحث داخل ${name}...`}
              className="input-nippur w-full rounded-2xl py-3 pr-4 pl-10 text-sm"
              style={{ direction: 'rtl' }}
            />
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold-dim" />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 rounded-2xl text-sm font-semibold transition-all ${
              showFilters ? 'btn-gold' : 'btn-outline-gold'
            }`}
          >
            <SlidersHorizontal size={15} />
            <span className="hidden sm:inline">فلترة</span>
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="glass rounded-2xl p-5 mb-6 border border-gold-border animate-slideDown">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Sort */}
              <div>
                <label className="text-clay-dark text-xs mb-2 block">الترتيب حسب</label>
                <div className="flex flex-col gap-1.5">
                  {[
                    { v: 'rating', l: '⭐ الأعلى تقييماً' },
                    { v: 'newest', l: '📅 الأحدث' },
                    { v: 'price-asc', l: '💰 السعر: الأقل أولاً' },
                    { v: 'price-desc', l: '💎 السعر: الأعلى أولاً' },
                    { v: 'reviews', l: '🗣️ الأكثر مراجعات' },
                  ].map(opt => (
                    <button
                      key={opt.v}
                      onClick={() => setSortBy(opt.v)}
                      className={`text-right text-sm py-1.5 px-3 rounded-xl transition-all ${
                        sortBy === opt.v
                          ? 'bg-gold-subtle text-gold-antique border border-gold-border'
                          : 'text-clay-dark hover:text-clay-light'
                      }`}
                    >
                      {opt.l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="text-clay-dark text-xs mb-2 block">
                  نطاق السعر: {(priceRange[0]/1000).toFixed(0)}ك — {(priceRange[1]/1000).toFixed(0)}ك د.ع
                </label>
                <input
                  type="range"
                  min={0}
                  max={20000}
                  step={500}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                  className="w-full accent-gold-antique"
                />
              </div>

              {/* Year */}
              <div>
                <label className="text-clay-dark text-xs mb-2 block">سنة النشر</label>
                <div className="flex gap-2 flex-wrap">
                  {[2024, 2023, 2022, 2021].map(y => (
                    <button
                      key={y}
                      className="btn-outline-gold text-xs px-3 py-1.5 rounded-xl"
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sort Quick Bar */}
        <div className="flex items-center gap-2 mb-6 scroll-row">
          {[
            { v: 'rating', l: 'الأعلى تقييماً' },
            { v: 'newest', l: 'الأحدث' },
            { v: 'price-asc', l: 'الأرخص' },
            { v: 'price-desc', l: 'الأغلى' },
          ].map(opt => (
            <button
              key={opt.v}
              onClick={() => setSortBy(opt.v)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                sortBy === opt.v
                  ? 'bg-gold-subtle text-gold-antique border border-gold-border'
                  : 'text-clay-dark hover:text-clay-light glass'
              }`}
            >
              {opt.l}
            </button>
          ))}
          <span className="text-clay-dark text-xs mr-auto flex-shrink-0">{filteredBooks.length} نتيجة</span>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="books-grid animate-fadeUp">
            {filteredBooks.map(book => (
              <div key={book.id} className="flex justify-center">
                <BookCard book={book} size="md" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">📭</p>
            <p className="text-clay-dark text-lg">لا توجد كتب مطابقة</p>
            <button onClick={() => { setSearch(''); setPriceRange([0, 20000]); }}
              className="btn-outline-gold px-6 py-2 rounded-2xl mt-4 text-sm">
              إعادة ضبط الفلاتر
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
