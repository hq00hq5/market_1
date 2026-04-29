'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, TrendingUp, Sparkles, MapPin, Tag, ChevronLeft } from 'lucide-react';
import BookCard from '@/components/ui/BookCard';
import PublisherBadge from '@/components/ui/PublisherBadge';
import {
  books, publishers, categories, sponsoredPublishers,
  newArrivals, bestsellers, nearbyBooks, formatPrice
} from '@/lib/mockData';

const FILTERS = [
  { id: 'all', label: 'الكل' },
  { id: 'bestseller', label: '🔥 الأكثر مبيعاً' },
  { id: 'new', label: '✨ وصل حديثاً' },
  { id: '2024', label: '📅 2024' },
  { id: 'sale', label: '🏷️ عروض خاصة' },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = useMemo(() => {
    let result = [...books];
    if (activeFilter === 'bestseller') result = result.filter(b => b.isBestseller);
    if (activeFilter === 'new') result = result.filter(b => b.isNew);
    if (activeFilter === '2024') result = result.filter(b => b.year === 2024);
    if (activeFilter === 'sale') result = result.filter(b => b.originalPrice);
    if (searchQuery) result = result.filter(b =>
      b.title.includes(searchQuery) || b.author.includes(searchQuery) || b.publisherName.includes(searchQuery)
    );
    return result;
  }, [activeFilter, searchQuery]);

  return (
    <div className="pt-28 pb-8">

      {/* ======================== HERO ======================== */}
      <section className="relative overflow-hidden mb-12">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full opacity-8 blur-3xl"
            style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 relative">
          <div className="text-center mb-10">
            <div className="cuneiform-divider mb-4 justify-center">
              <span className="text-gold-dim text-xs tracking-widest">𒀭 𒈗 𒂗 𒆳 𒌷 𒅎 𒀭</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-4">
              <span className="gold-shimmer">اكتشف</span>
              <span className="text-clay-light"> عالم </span>
              <span className="gold-shimmer">الكتاب</span>
            </h1>
            <p className="text-clay-dark text-lg max-w-xl mx-auto leading-relaxed">
              آلاف الكتب المنتقاة من أرقى دور النشر العربية والعالمية،
              توصيل فاخر لباب بيتك
            </p>
          </div>

          {/* Search Bar — Hero */}
          <div className="max-w-2xl mx-auto relative">
            <form onSubmit={e => { e.preventDefault(); }}>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن كتاب، مؤلف، أو دار نشر..."
                  className="input-nippur w-full rounded-3xl py-4 pr-6 pl-14 text-base shadow-gold"
                  style={{ direction: 'rtl' }}
                />
                <button
                  type="submit"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 btn-gold rounded-2xl flex items-center justify-center"
                >
                  <Search size={16} />
                </button>
              </div>
            </form>

            {/* Quick Tags */}
            <div className="flex gap-2 mt-3 justify-center flex-wrap">
              {['روايات', 'تاريخ', 'فلسفة', 'شعر', 'علوم'].map(tag => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="btn-outline-gold text-xs px-3 py-1 rounded-full"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 space-y-14">

        {/* ======================== QUICK FILTERS ======================== */}
        <section>
          <div className="scroll-row pb-2 gap-2">
            {FILTERS.map(f => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`
                  flex-shrink-0 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300
                  ${activeFilter === f.id
                    ? 'btn-gold shadow-gold-sm'
                    : 'glass text-clay-light hover:border-gold-antique hover:text-gold-antique'}
                `}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Filtered Results */}
          {activeFilter !== 'all' && (
            <div className="mt-6 books-grid animate-fadeUp">
              {filteredBooks.slice(0, 8).map(book => (
                <div key={book.id} className="flex justify-center">
                  <BookCard book={book} size="md" />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ======================== SPONSORED PUBLISHERS ======================== */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-2xl text-clay-light">مكتبات مميزة</h2>
              <p className="text-clay-dark text-sm mt-0.5">دور النشر الشريكة في نيپور</p>
            </div>
            <Link href="/categories?tab=publishers"
              className="flex items-center gap-1 text-gold-antique text-sm hover:text-gold-light transition-colors">
              عرض الكل <ChevronLeft size={14} />
            </Link>
          </div>

          {/* Publisher strip */}
          <div className="glass rounded-3xl p-5 border border-gold-border">
            <div className="scroll-row">
              {publishers.map(pub => (
                <PublisherBadge key={pub.id} publisher={pub} size="md" />
              ))}
            </div>
          </div>
        </section>

        {/* ======================== NEWLY ARRIVED ======================== */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-gold-gradient rounded-full" />
              <div>
                <h2 className="font-display text-2xl text-clay-light">وصل حديثاً</h2>
                <p className="text-clay-dark text-xs">أحدث الإصدارات لهذا الموسم</p>
              </div>
            </div>
            <Link href="/?filter=new"
              className="flex items-center gap-1 text-gold-antique text-sm hover:text-gold-light transition-colors">
              المزيد <ChevronLeft size={14} />
            </Link>
          </div>
          <div className="scroll-row">
            {newArrivals.map(book => (
              <BookCard key={book.id} book={book} size="md" />
            ))}
            {/* Fill with other books if not enough new ones */}
            {newArrivals.length < 4 && books.filter(b => !b.isNew).slice(0, 4 - newArrivals.length).map(book => (
              <BookCard key={book.id} book={book} size="md" />
            ))}
          </div>
        </section>

        {/* ======================== NIPPUR PICKS ======================== */}
        <section className="relative">
          {/* Background glow */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.05) 0%, transparent 70%)' }} />

          <div className="glass rounded-3xl p-6 border border-gold-border relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gold-gradient flex items-center justify-center shadow-gold-sm">
                <Sparkles size={18} className="text-royal-black" />
              </div>
              <div>
                <h2 className="font-display text-2xl text-clay-light">ترشيحات نيپور</h2>
                <p className="text-clay-dark text-xs">انتقاء خاص من فريق نيپور لأفضل الكتاب</p>
              </div>
            </div>

            {/* Featured book (large) + row */}
            <div className="flex gap-6">
              {/* Big featured card */}
              {books[8] && (
                <Link href={`/book/${books[8].id}`} className="flex-shrink-0 w-40 group hidden md:block">
                  <div className="h-56 rounded-2xl overflow-hidden relative">
                    <img src={books[8].cover} alt={books[8].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 p-3">
                      <p className="text-gold-antique text-xs font-bold">⭐ {books[8].rating}</p>
                      <p className="text-clay-light text-sm font-bold line-clamp-2">{books[8].title}</p>
                    </div>
                  </div>
                  <p className="text-gold-antique text-sm font-black mt-2">{formatPrice(books[8].price)}</p>
                </Link>
              )}
              {/* Scrollable row */}
              <div className="flex-1 scroll-row">
                {bestsellers.map(book => (
                  <BookCard key={book.id} book={book} size="md" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================== CATEGORIES GRID ======================== */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-gold-gradient rounded-full" />
              <div>
                <h2 className="font-display text-2xl text-clay-light">تصفح حسب التصنيف</h2>
                <p className="text-clay-dark text-xs">اكتشف الكتب في كل مجال</p>
              </div>
            </div>
            <Link href="/categories"
              className="flex items-center gap-1 text-gold-antique text-sm hover:text-gold-light transition-colors">
              كل التصنيفات <ChevronLeft size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className="relative group rounded-2xl overflow-hidden cursor-pointer"
                style={{
                  height: i % 3 === 0 ? '200px' : '160px',
                  animationDelay: `${i * 0.05}s`
                }}
              >
                <img src={cat.image} alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `rgba(${parseInt(cat.color.slice(1,3),16)},${parseInt(cat.color.slice(3,5),16)},${parseInt(cat.color.slice(5,7),16)},0.3)` }} />
                <div className="absolute bottom-0 p-3">
                  <p className="text-xl mb-0.5">{cat.icon}</p>
                  <h3 className="text-clay-light font-bold text-sm">{cat.name}</h3>
                  <p className="text-clay-dark text-xs">{cat.count.toLocaleString('ar')} كتاب</p>
                </div>
                <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="glass-gold text-gold-antique text-xs px-2 py-0.5 rounded-full border border-gold-border">
                    تصفح
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ======================== MOST ORDERED NEARBY ======================== */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-gold-gradient rounded-full" />
              <div>
                <h2 className="font-display text-2xl text-clay-light">الأكثر طلباً في منطقتك</h2>
                <div className="flex items-center gap-1 text-clay-dark text-xs mt-0.5">
                  <MapPin size={10} className="text-gold-antique" />
                  <span>بغداد، الكرادة</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-gold-antique text-xs glass-gold px-2 py-1 rounded-xl border border-gold-border">
              <TrendingUp size={12} />
              <span>مباشر</span>
            </div>
          </div>

          <div className="scroll-row">
            {nearbyBooks.map(book => (
              <BookCard key={book.id} book={book} size="md" />
            ))}
          </div>
        </section>

        {/* ======================== SPECIAL OFFER BANNER ======================== */}
        <section>
          <div className="relative rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1A1208 0%, #2A1F0A 40%, #1A1208 100%)',
              border: '1px solid rgba(201,168,76,0.4)',
              boxShadow: '0 0 40px rgba(201,168,76,0.1)',
            }}>
            {/* BG pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="absolute text-6xl text-gold-antique select-none"
                  style={{ top: `${Math.random() * 80}%`, left: `${Math.random() * 90}%`, opacity: 0.4 }}>
                  𒀭
                </div>
              ))}
            </div>

            <div className="relative p-8 md:flex items-center justify-between gap-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Tag size={16} className="text-gold-antique" />
                  <span className="text-gold-antique text-sm font-bold tracking-widest uppercase">عرض خاص</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl text-clay-light mb-2">
                  اشترِ 3 كتب
                  <span className="text-gold-gradient block">واحصل على خصم 15%</span>
                </h2>
                <p className="text-clay-dark text-sm max-w-sm">
                  من أي دار نشر في نيپور. العرض ساري حتى نهاية الشهر.
                </p>
              </div>
              <div className="mt-6 md:mt-0 flex flex-col gap-3">
                <Link href="/categories"
                  className="btn-gold px-8 py-3 rounded-2xl text-base font-bold text-center whitespace-nowrap shadow-gold">
                  تسوق الآن
                </Link>
                <p className="text-clay-dark text-xs text-center">يُطبق تلقائياً عند الدفع</p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== ALL BOOKS GRID ======================== */}
        {activeFilter === 'all' && !searchQuery && (
          <section>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gold-gradient rounded-full" />
                <h2 className="font-display text-2xl text-clay-light">كل الكتاب</h2>
              </div>
            </div>
            <div className="books-grid">
              {books.map(book => (
                <div key={book.id} className="flex justify-center">
                  <BookCard book={book} size="md" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Search Results */}
        {searchQuery && (
          <section>
            <h2 className="font-display text-xl text-clay-light mb-5">
              نتائج البحث عن: <span className="text-gold-antique">"{searchQuery}"</span>
              <span className="text-clay-dark text-sm mr-3">({filteredBooks.length} كتاب)</span>
            </h2>
            {filteredBooks.length > 0 ? (
              <div className="books-grid">
                {filteredBooks.map(book => (
                  <div key={book.id} className="flex justify-center">
                    <BookCard book={book} size="md" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-6xl mb-4">📚</p>
                <p className="text-clay-dark text-lg">لم نجد كتباً مطابقة لبحثك</p>
                <button onClick={() => setSearchQuery('')}
                  className="btn-outline-gold px-6 py-2 rounded-2xl mt-4 text-sm">
                  مسح البحث
                </button>
              </div>
            )}
          </section>
        )}

      </div>
    </div>
  );
}
