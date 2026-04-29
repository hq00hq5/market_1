'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Package, Truck, CheckCircle2, Clock, MapPin, Phone, ChevronLeft } from 'lucide-react';

const STEPS = [
  {
    id: 'preparing',
    label: 'قيد التجهيز في المكتبة',
    sub: 'يقوم فريق المكتبة بتجهيز طلبك وتغليفه',
    icon: Package,
    time: '10:30 ص',
    done: true,
  },
  {
    id: 'shipping',
    label: 'مع المندوب',
    sub: 'المندوب في طريقه إليك — المسافة المتبقية 3.2 كم',
    icon: Truck,
    time: '12:15 م',
    done: true,
  },
  {
    id: 'delivered',
    label: 'تم التسليم',
    sub: 'تم تسليم طلبك بنجاح',
    icon: CheckCircle2,
    time: '—',
    done: false,
  },
];

const ORDERS = [
  { id: 'NP-2024-001', status: 'shipping', date: '7 أبريل 2024', items: 2, total: 21000 },
  { id: 'NP-2024-002', status: 'delivered', date: '2 أبريل 2024', items: 1, total: 11500 },
  { id: 'NP-2024-003', status: 'preparing', date: '1 أبريل 2024', items: 3, total: 28000 },
];

export default function TrackingPage() {
  const [activeOrder, setActiveOrder] = useState('NP-2024-001');
  const order = ORDERS.find(o => o.id === activeOrder)!;

  const statusLabel: Record<string, string> = {
    preparing: 'قيد التجهيز',
    shipping: 'في الطريق',
    delivered: 'تم التسليم',
  };
  const statusColor: Record<string, string> = {
    preparing: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
    shipping: 'text-blue-400 border-blue-400/30 bg-blue-400/10',
    delivered: 'text-green-400 border-green-400/30 bg-green-400/10',
  };

  const currentStep = order.status === 'preparing' ? 0 : order.status === 'shipping' ? 1 : 2;

  return (
    <div className="pt-28 pb-16 max-w-4xl mx-auto px-4">

      <div className="flex items-center gap-3 mb-8">
        <Truck className="text-gold-antique" size={24} />
        <h1 className="font-display text-3xl text-clay-light">تتبع طلباتي</h1>
      </div>

      {/* Orders List */}
      <div className="flex gap-3 mb-8 scroll-row pb-2">
        {ORDERS.map(o => (
          <button
            key={o.id}
            onClick={() => setActiveOrder(o.id)}
            className={`flex-shrink-0 p-3 rounded-2xl text-right transition-all border ${
              activeOrder === o.id
                ? 'bg-gold-subtle border-gold-border'
                : 'glass border-gold-border/30 hover:border-gold-border/60'
            }`}
          >
            <p className={`text-xs font-bold ${activeOrder === o.id ? 'text-gold-antique' : 'text-clay-dark'}`}>
              طلب #{o.id}
            </p>
            <p className="text-clay-dark text-xs mt-0.5">{o.date}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full border mt-1.5 inline-block ${statusColor[o.status]}`}>
              {statusLabel[o.status]}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Timeline */}
        <div className="card-nippur rounded-3xl p-6">
          <h2 className="text-clay-light font-bold mb-6 flex items-center gap-2">
            <Clock size={18} className="text-gold-antique" />
            حالة الطلب #{order.id}
          </h2>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute right-5 top-5 bottom-5 w-0.5 bg-surface-raised" />
            <div
              className="absolute right-5 top-5 w-0.5 bg-gold-gradient transition-all duration-1000"
              style={{ height: `${(currentStep / (STEPS.length - 1)) * 85}%` }}
            />

            <div className="space-y-8">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const isActive = i === currentStep;
                const isDone = i < currentStep || (order.status === 'delivered' && i <= 2);
                return (
                  <div key={step.id} className="flex items-start gap-4 relative">
                    {/* Icon */}
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 relative z-10 transition-all duration-500 ${
                      isDone
                        ? 'bg-gold-gradient shadow-gold-sm'
                        : isActive
                        ? 'glass-gold border border-gold-border animate-pulse-gold'
                        : 'glass border border-gold-border/30'
                    }`}>
                      <Icon size={18} className={isDone || isActive ? 'text-royal-black' : 'text-clay-dark'} />
                    </div>

                    <div className="flex-1 pt-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-bold text-sm ${isActive || isDone ? 'text-clay-light' : 'text-clay-dark'}`}>
                          {step.label}
                        </h3>
                        {step.time !== '—' && (
                          <span className="text-clay-dark text-xs">{step.time}</span>
                        )}
                      </div>
                      <p className={`text-xs mt-0.5 ${isActive ? 'text-gold-antique' : 'text-clay-dark'}`}>
                        {step.sub}
                      </p>

                      {/* Shipping — Live info */}
                      {step.id === 'shipping' && isActive && (
                        <div className="mt-3 glass-gold rounded-xl p-3 border border-gold-border animate-fadeUp">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-full bg-surface-raised flex items-center justify-center">
                              🛵
                            </div>
                            <div>
                              <p className="text-clay-light text-xs font-bold">أحمد المندوب</p>
                              <p className="text-gold-antique text-xs">3.2 كم — ~12 دقيقة</p>
                            </div>
                            <a href="tel:+9647001234567"
                              className="mr-auto p-1.5 glass rounded-xl text-gold-antique hover:shadow-gold-sm transition-all">
                              <Phone size={13} />
                            </a>
                          </div>
                          <div className="flex items-center gap-1.5 text-clay-dark text-xs">
                            <MapPin size={11} className="text-gold-antique" />
                            الكرادة، شارع الجامعة
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="space-y-4">
          <div className="card-nippur rounded-3xl p-5">
            <h3 className="text-clay-light font-bold mb-4">تفاصيل الطلب</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-clay-dark">رقم الطلب</span>
                <span className="text-clay-light font-mono font-bold">#{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-clay-dark">التاريخ</span>
                <span className="text-clay-light">{order.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-clay-dark">عدد الكتب</span>
                <span className="text-clay-light">{order.items} كتاب</span>
              </div>
              <div className="flex justify-between border-t border-gold-border/30 pt-2.5">
                <span className="text-clay-light font-bold">الإجمالي</span>
                <span className="text-gold-antique font-black">
                  {new Intl.NumberFormat('ar-IQ').format(order.total)} د.ع
                </span>
              </div>
            </div>
          </div>

          <div className="card-nippur rounded-3xl p-5">
            <h3 className="text-clay-light font-bold mb-4 flex items-center gap-2">
              <MapPin size={16} className="text-gold-antique" /> عنوان التوصيل
            </h3>
            <div className="glass rounded-xl p-3 border border-gold-border/30">
              <p className="text-clay-light text-sm font-bold">المنزل 🏠</p>
              <p className="text-clay-dark text-xs mt-1">بغداد — الكرادة — شارع الجامعة، بناية الأمل، طابق 3</p>
            </div>
          </div>

          <Link href="/" className="card-nippur rounded-3xl p-5 block group hover:border-gold-antique/40 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-clay-light font-bold">هل تريد طلباً جديداً؟</p>
                <p className="text-clay-dark text-xs mt-0.5">تصفح آلاف الكتب في نيپور</p>
              </div>
              <ChevronLeft size={20} className="text-gold-antique group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
