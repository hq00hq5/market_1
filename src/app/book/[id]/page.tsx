'use client';

import React, { useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Star, ShoppingCart, Bell, Gift, ArrowRight, Heart,
  Share2, Shield, Truck, BookOpen, User, Calendar, Tag, Package
} from 'lucide-react';
import BookCard from '@/components/ui/BookCard';
import { getBookById, books, formatPrice } from '@/lib/mockData';
import { useCart } from '@/context/CartContext';

export default function BookPage() {
  const params = useParams();
  const book = getBookById(params?.id as string);
  if (!book) return notFound();

  const { addToCart, lastAdded } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [notified, setNotified] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const [giftMsg, setGiftMsg] = useState('');
  const [wished, setWished] = useState(false);

  const isOutOfStock = book.stock === 0;
  const isJustAdded = lastAdded === book.id;
  const images = [book.cover, book.backCover, book.samplePage].filter(Boolean) as string[];

  // Suggested books (same category)
  const suggested = books.filter(b => b.category === book.category && b.id !== book.id).slice(0, 5);

  // Bundle offer
  const bundlePartner = books.find(b => b.publisherId === book.publisherId && b.id !== book.id);

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-clay-dark text-sm mb-6">
        <Link href="/" className="hover:text-gold-antique transition-colors">الرئيسية</Link>
        <span>/</span>
        <Link href={`/categories/${book.category}`} className="hover:text-gold-antique transition-colors">
          {book.category}
        </Link>
        <span>/</span>
        <span className="text-clay-light line-clamp-1">{book.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* ===== LEFT: IMAGES ===== */}
        <div>
          {/* Main Image */}
          <div className="relative rounded-3xl overflow-hidden bg-surface-DEFAULT aspect-[3/4] max-h-[520px] shadow-card group">
            <img
              src={images[activeImg]}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

            {/* Badges */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {book.isNew && (
                <span className="bg-gold-gradient text-royal-black text-xs font-black px-3 py-1 rounded-full shadow-gold-sm">
                  ✨ جديد
                </span>
              )}
              {book.isBestseller && (
                <span className="glass-gold text-gold-antique text-xs font-bold px-3 py-1 rounded-full border border-gold-border">
                  🔥 الأكثر مبيعاً
                </span>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={() => setWished(!wished)}
              className={`absolute top-4 left-4 w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                wished ? 'bg-red-500/80 text-white' : 'glass text-clay-light hover:text-gold-antique'
              }`}
            >
              <Heart size={18} className={wished ? 'fill-white' : ''} />
            </button>

            {/* Out of stock */}
            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="glass-dark border border-gold-border px-6 py-3 rounded-2xl text-center">
                  <p className="text-clay-light font-bold">نافد من المخزون</p>
                  <p className="text-clay-dark text-xs mt-1">سيُعاد التوفر قريباً</p>
                </div>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative w-20 h-24 rounded-2xl overflow-hidden transition-all duration-200 ${
                    activeImg === i
                      ? 'ring-2 ring-gold-antique shadow-gold-sm scale-105'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
              <div className="flex items-center gap-1 text-clay-dark text-xs mr-auto self-end mb-1">
                <BookOpen size={12} />
                <span>اضغط للتكبير</span>
              </div>
            </div>
          )}
        </div>

        {/* ===== RIGHT: DETAILS ===== */}
        <div className="flex flex-col gap-6">

          {/* Title */}
          <div>
            <Link href={`/categories/${book.publisherId}`}
              className="text-gold-dim text-sm hover:text-gold-antique transition-colors">
              {book.publisherName}
            </Link>
            <h1 className="font-display text-3xl md:text-4xl text-clay-light font-bold mt-1 leading-tight">
              {book.title}
            </h1>
            <p className="text-clay-dark text-base mt-2">بقلم {book.author}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={14}
                    className={s <= Math.round(book.rating) ? 'text-gold-antique fill-gold-antique' : 'text-clay-dark'} />
                ))}
              </div>
              <span className="text-gold-antique font-bold">{book.rating}</span>
              <span className="text-clay-dark text-sm">({book.reviews.toLocaleString('ar')} مراجعة)</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3">
            <span className="font-black text-4xl text-gold-antique">{formatPrice(book.price)}</span>
            {book.originalPrice && (
              <>
                <span className="text-clay-dark text-xl line-through">{formatPrice(book.originalPrice)}</span>
                <span className="bg-red-600/80 text-white text-sm font-bold px-2 py-0.5 rounded-full">
                  خصم {Math.round((1 - book.price / book.originalPrice) * 100)}%
                </span>
              </>
            )}
          </div>

          {/* Product Table */}
          <div className="glass rounded-2xl p-4 border border-gold-border">
            <h3 className="text-gold-antique text-sm font-bold mb-3">تفاصيل الكتاب</h3>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-gold-border/30">
                {[
                  { icon: <User size={13}/>, label: 'المؤلف', val: book.author },
                  { icon: <Calendar size={13}/>, label: 'سنة الطبعة', val: book.year },
                  { icon: <Tag size={13}/>, label: 'نوع الغلاف', val: book.coverType },
                  { icon: <Package size={13}/>, label: 'المتوفر', val: isOutOfStock ? 'نافد' : `${book.stock} نسخة` },
                  { icon: <BookOpen size={13}/>, label: 'التصنيف', val: book.category },
                ].map(row => (
                  <tr key={row.label}>
                    <td className="py-2.5 text-clay-dark flex items-center gap-1.5">
                      <span className="text-gold-dim">{row.icon}</span>
                      {row.label}
                    </td>
                    <td className="py-2.5 text-clay-light text-left font-medium">{row.val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tags */}
          <div className="flex gap-2 flex-wrap">
            {book.tags.map(tag => (
              <span key={tag} className="glass-gold text-gold-antique text-xs px-3 py-1 rounded-full border border-gold-border">
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-clay-light font-bold mb-2">نبذة عن الكتاب</h3>
            <p className="text-clay-dark text-sm leading-relaxed">{book.description}</p>
          </div>

          {/* Bundle Offer */}
          {bundlePartner && (
            <div className="relative rounded-2xl overflow-hidden border border-gold-border"
              style={{ background: 'linear-gradient(135deg, #1A1208 0%, #2A1F0A 100%)' }}>
              <div className="p-4">
                <p className="text-gold-antique text-xs font-bold mb-2">✦ عرض الحزمة</p>
                <p className="text-clay-light text-sm">
                  اشترِ هذا الكتاب مع <strong>{bundlePartner.title}</strong> من نفس الدار
                  واحصل على <strong className="text-gold-antique">خصم 10%</strong>
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-10 h-12 rounded-lg overflow-hidden">
                    <img src={bundlePartner.cover} alt={bundlePartner.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-clay-light text-xs font-bold">{bundlePartner.title}</p>
                    <p className="text-clay-dark text-xs">{formatPrice(bundlePartner.price)}</p>
                  </div>
                  <button className="btn-gold text-xs px-3 py-1.5 rounded-xl mr-auto">
                    أضف للحزمة
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            {isOutOfStock ? (
              <button
                onClick={() => setNotified(!notified)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base transition-all duration-300 ${
                  notified
                    ? 'bg-green-600/80 text-white border border-green-500/50'
                    : 'btn-outline-gold'
                }`}
              >
                <Bell size={18} />
                {notified ? '✓ سيصلك تنبيه عند التوفر' : 'تنبيهني عند التوفر'}
              </button>
            ) : (
              <>
                <button
                  onClick={() => addToCart(book)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base transition-all duration-300 ${
                    isJustAdded ? 'bg-green-600/80 text-white' : 'btn-gold shadow-gold'
                  }`}
                >
                  <ShoppingCart size={18} />
                  {isJustAdded ? '✓ تمت الإضافة!' : 'أضف إلى السلة'}
                </button>
                <button
                  onClick={() => setShowGift(!showGift)}
                  className={`px-4 py-4 rounded-2xl transition-all duration-300 ${
                    showGift ? 'btn-gold' : 'btn-outline-gold'
                  }`}
                  title="أهدِ هذا الكتاب"
                >
                  <Gift size={18} />
                </button>
                <button className="px-4 py-4 rounded-2xl btn-outline-gold" title="مشاركة">
                  <Share2 size={18} />
                </button>
              </>
            )}
          </div>

          {/* Gift Section */}
          {showGift && !isOutOfStock && (
            <div className="glass rounded-2xl p-4 border border-gold-border animate-slideDown">
              <h3 className="text-gold-antique font-bold mb-3 flex items-center gap-2">
                <Gift size={16} /> إهداء فاخر
              </h3>
              <textarea
                value={giftMsg}
                onChange={e => setGiftMsg(e.target.value)}
                placeholder="اكتب رسالتك الإهدائية هنا..."
                rows={3}
                className="input-nippur w-full rounded-xl p-3 text-sm resize-none"
                style={{ direction: 'rtl' }}
              />
              <div className="flex items-center gap-2 mt-3">
                <Shield size={13} className="text-gold-dim" />
                <p className="text-clay-dark text-xs">تغليف ورقي فاخر + رسالة رقمية للمستلم</p>
              </div>
              <button
                onClick={() => addToCart(book)}
                className="btn-gold w-full py-3 rounded-xl mt-3 text-sm font-bold"
              >
                🎁 أضف كهدية للسلة
              </button>
            </div>
          )}

          {/* Delivery Promises */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <Truck size={16}/>, label: 'توصيل سريع', sub: 'خلال 24 ساعة' },
              { icon: <Shield size={16}/>, label: 'دفع آمن', sub: '100% مضمون' },
              { icon: <Package size={16}/>, label: 'تغليف فاخر', sub: 'حماية كاملة' },
            ].map(item => (
              <div key={item.label} className="glass rounded-xl p-3 text-center border border-gold-border/30">
                <div className="text-gold-antique flex justify-center mb-1">{item.icon}</div>
                <p className="text-clay-light text-xs font-bold">{item.label}</p>
                <p className="text-clay-dark text-xs">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== SUGGESTED BOOKS ===== */}
      {suggested.length > 0 && (
        <section className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gold-gradient rounded-full" />
            <h2 className="font-display text-2xl text-clay-light">كتب قد تعجبك</h2>
          </div>
          <div className="scroll-row">
            {suggested.map(b => <BookCard key={b.id} book={b} size="md" />)}
          </div>
        </section>
      )}
    </div>
  );
}
