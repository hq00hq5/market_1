'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, Gift, ShoppingBag, CreditCard, Wallet, Tag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/mockData';

export default function CartPage() {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [payMethod, setPayMethod] = useState<'wallet' | 'card' | 'cash'>('wallet');

  const discount = promoApplied ? Math.floor(totalPrice * 0.1) : 0;
  const delivery = 3000;
  const finalTotal = totalPrice - discount + delivery;

  const applyPromo = () => {
    if (promoCode.toLowerCase() === 'nippur10') setPromoApplied(true);
  };

  if (items.length === 0) {
    return (
      <div className="pt-28 pb-16 flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="text-8xl mb-6 animate-float">📚</div>
        <h1 className="font-display text-3xl text-clay-light mb-3">سلتك فارغة</h1>
        <p className="text-clay-dark text-center mb-8 max-w-sm">
          لم تضف أي كتب بعد. اكتشف مجموعتنا الفاخرة وأضف ما يناسبك.
        </p>
        <Link href="/" className="btn-gold px-8 py-3 rounded-2xl font-bold text-base">
          تصفح الكتب
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-4">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingBag className="text-gold-antique" size={24} />
        <h1 className="font-display text-3xl text-clay-light">سلة التسوق</h1>
        <span className="glass-gold text-gold-antique text-sm px-2.5 py-0.5 rounded-full border border-gold-border">
          {totalItems} كتاب
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.book.id} className="card-nippur rounded-2xl p-4 flex gap-4">
              <Link href={`/book/${item.book.id}`} className="flex-shrink-0">
                <div className="w-20 h-28 rounded-xl overflow-hidden">
                  <img src={item.book.cover} alt={item.book.title} className="w-full h-full object-cover" />
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link href={`/book/${item.book.id}`}>
                      <h3 className="text-clay-light font-bold hover:text-gold-antique transition-colors line-clamp-1">
                        {item.book.title}
                      </h3>
                    </Link>
                    <p className="text-clay-dark text-sm">{item.book.author}</p>
                    <p className="text-clay-dark text-xs mt-0.5">{item.book.publisherName}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.book.id)}
                    className="p-1.5 rounded-xl text-clay-dark hover:text-red-400 hover:bg-red-400/10 transition-colors flex-shrink-0"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                {item.isGift && (
                  <div className="flex items-center gap-1.5 mt-2 glass-gold px-2 py-1 rounded-lg w-fit border border-gold-border">
                    <Gift size={12} className="text-gold-antique" />
                    <span className="text-gold-antique text-xs">هدية</span>
                  </div>
                )}

                <div className="flex items-center justify-between mt-3">
                  {/* Qty Controls */}
                  <div className="flex items-center gap-1 glass rounded-xl border border-gold-border/30">
                    <button
                      onClick={() => updateQuantity(item.book.id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center text-clay-dark hover:text-gold-antique transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-clay-light text-sm font-bold w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.book.id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center text-clay-dark hover:text-gold-antique transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <span className="text-gold-antique font-black text-lg">
                    {formatPrice(item.book.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="space-y-4">

          {/* Promo Code */}
          <div className="card-nippur rounded-2xl p-4">
            <h3 className="text-clay-light font-bold mb-3 flex items-center gap-2">
              <Tag size={16} className="text-gold-antique" /> كود خصم
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                placeholder="أدخل الكود..."
                className="input-nippur flex-1 rounded-xl py-2 px-3 text-sm"
                disabled={promoApplied}
              />
              <button
                onClick={applyPromo}
                disabled={promoApplied}
                className={`px-3 rounded-xl text-sm font-bold transition-all ${
                  promoApplied ? 'bg-green-600/80 text-white' : 'btn-gold'
                }`}
              >
                {promoApplied ? '✓' : 'تطبيق'}
              </button>
            </div>
            {promoApplied && (
              <p className="text-green-400 text-xs mt-2">✓ تم تطبيق خصم 10%!</p>
            )}
            <p className="text-clay-dark text-xs mt-1">جرب: NIPPUR10</p>
          </div>

          {/* Payment Method */}
          <div className="card-nippur rounded-2xl p-4">
            <h3 className="text-clay-light font-bold mb-3">طريقة الدفع</h3>
            <div className="space-y-2">
              {[
                { k: 'wallet', icon: <Wallet size={16}/>, label: 'المحفظة الإلكترونية', sub: 'رصيدك: 250,000 د.ع' },
                { k: 'card',   icon: <CreditCard size={16}/>, label: 'بطاقة ائتمانية', sub: 'Visa / Mastercard' },
                { k: 'cash',   icon: <span className="text-sm">💵</span>, label: 'الدفع عند الاستلام', sub: 'نقداً أو بطاقة' },
              ].map(opt => (
                <button
                  key={opt.k}
                  onClick={() => setPayMethod(opt.k as 'wallet' | 'card' | 'cash')}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-right ${
                    payMethod === opt.k
                      ? 'bg-gold-subtle border border-gold-border text-gold-antique'
                      : 'glass text-clay-dark hover:text-clay-light border border-transparent'
                  }`}
                >
                  <span className={payMethod === opt.k ? 'text-gold-antique' : 'text-clay-dark'}>
                    {opt.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold">{opt.label}</p>
                    <p className="text-xs opacity-70">{opt.sub}</p>
                  </div>
                  {payMethod === opt.k && (
                    <div className="w-4 h-4 rounded-full bg-gold-gradient mr-auto flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Price Summary */}
          <div className="card-nippur rounded-2xl p-5">
            <h3 className="text-clay-light font-bold mb-4">ملخص الطلب</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-clay-dark">المجموع الفرعي</span>
                <span className="text-clay-light">{formatPrice(totalPrice)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>خصم الكود (10%)</span>
                  <span>- {formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-clay-dark">رسوم التوصيل</span>
                <span className="text-clay-light">{formatPrice(delivery)}</span>
              </div>
              <div className="border-t border-gold-border pt-3 flex justify-between">
                <span className="text-clay-light font-bold">الإجمالي</span>
                <span className="text-gold-antique font-black text-xl">{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <Link
              href="/tracking"
              className="btn-gold w-full py-4 rounded-2xl font-bold text-base text-center block mt-5 shadow-gold"
              onClick={() => {/* place order */}}
            >
              إتمام الطلب
            </Link>

            <Link
              href="/"
              className="flex items-center justify-center gap-1 text-clay-dark text-sm hover:text-gold-antique transition-colors mt-3"
            >
              <ArrowRight size={14} />
              متابعة التسوق
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
