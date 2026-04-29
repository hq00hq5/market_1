'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  User, Package, Heart, Wallet, Settings, Star,
  MapPin, Plus, GripVertical, ChevronLeft, LogOut, Bell
} from 'lucide-react';
import { publishers, formatPrice } from '@/lib/mockData';

const TABS = [
  { id: 'orders', label: 'طلباتي', icon: Package },
  { id: 'favorites', label: 'المفضلة', icon: Heart },
  { id: 'wallet', label: 'المحفظة', icon: Wallet },
  { id: 'settings', label: 'الإعدادات', icon: Settings },
];

const MOCK_ORDERS = [
  { id: 'NP-2024-001', date: '7 أبريل', status: 'shipping', items: 2, total: 21000 },
  { id: 'NP-2024-002', date: '2 أبريل', status: 'delivered', items: 1, total: 11500 },
  { id: 'NP-2024-003', date: '1 أبريل', status: 'delivered', items: 3, total: 28000 },
];

const WALLET_TX = [
  { label: 'شحن رصيد', amount: +100000, date: '5 أبريل' },
  { label: 'طلب #NP-2024-002', amount: -11500, date: '2 أبريل' },
  { label: 'طلب #NP-2024-003', amount: -28000, date: '1 أبريل' },
  { label: 'شحن رصيد', amount: +200000, date: '25 مارس' },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('orders');
  const [favoritePublishers, setFavoritePublishers] = useState(publishers.slice(0, 4));
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const walletBalance = 250000;

  const statusLabel: Record<string, string> = {
    preparing: 'قيد التجهيز', shipping: 'في الطريق', delivered: 'تم التسليم'
  };
  const statusColor: Record<string, string> = {
    preparing: 'text-yellow-400', shipping: 'text-blue-400', delivered: 'text-green-400'
  };

  return (
    <div className="pt-28 pb-16 max-w-5xl mx-auto px-4">

      {/* Profile Header */}
      <div className="glass rounded-3xl p-6 mb-8 border border-gold-border flex flex-col sm:flex-row gap-5 items-start sm:items-center">
        <div className="w-20 h-20 rounded-3xl bg-gold-gradient flex items-center justify-center shadow-gold flex-shrink-0">
          <User size={36} className="text-royal-black" />
        </div>
        <div className="flex-1">
          <h1 className="font-display text-2xl text-clay-light font-bold">محمد القارئ</h1>
          <p className="text-clay-dark text-sm mt-0.5">mohammed@nippur.iq</p>
          <div className="flex gap-3 mt-3">
            <div className="glass-gold px-3 py-1 rounded-xl border border-gold-border text-center">
              <p className="text-gold-antique font-black text-lg">12</p>
              <p className="text-clay-dark text-xs">طلب</p>
            </div>
            <div className="glass-gold px-3 py-1 rounded-xl border border-gold-border text-center">
              <p className="text-gold-antique font-black text-lg">47</p>
              <p className="text-clay-dark text-xs">كتاب</p>
            </div>
            <div className="glass-gold px-3 py-1 rounded-xl border border-gold-border text-center">
              <p className="text-gold-antique font-black text-lg">4</p>
              <p className="text-clay-dark text-xs">مكتبة</p>
            </div>
          </div>
        </div>
        <button className="glass border border-gold-border/30 text-clay-dark hover:text-red-400 p-2 rounded-xl transition-colors self-start">
          <LogOut size={18} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 scroll-row pb-1">
        {TABS.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                activeTab === tab.id ? 'btn-gold shadow-gold-sm' : 'glass text-clay-dark hover:text-clay-light border border-gold-border/30'
              }`}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===== ORDERS ===== */}
      {activeTab === 'orders' && (
        <div className="space-y-4 animate-fadeUp">
          {MOCK_ORDERS.map(order => (
            <div key={order.id} className="card-nippur rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl glass-gold border border-gold-border flex items-center justify-center flex-shrink-0">
                <Package size={20} className="text-gold-antique" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-clay-light font-bold text-sm">طلب #{order.id}</span>
                  <span className={`text-xs font-bold ${statusColor[order.status]}`}>
                    {statusLabel[order.status]}
                  </span>
                </div>
                <p className="text-clay-dark text-xs mt-0.5">
                  {order.date} · {order.items} كتب · {formatPrice(order.total)}
                </p>
              </div>
              <Link href="/tracking"
                className="p-2 glass rounded-xl text-clay-dark hover:text-gold-antique transition-colors">
                <ChevronLeft size={16} />
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* ===== FAVORITES (Drag & Drop) ===== */}
      {activeTab === 'favorites' && (
        <div className="animate-fadeUp">
          <p className="text-clay-dark text-sm mb-4">اسحب لإعادة ترتيب مكتباتك المفضلة</p>
          <div className="space-y-3">
            {favoritePublishers.map((pub, i) => (
              <div
                key={pub.id}
                draggable
                onDragStart={() => setDragIndex(i)}
                onDragOver={e => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex === null || dragIndex === i) return;
                  const arr = [...favoritePublishers];
                  const [moved] = arr.splice(dragIndex, 1);
                  arr.splice(i, 0, moved);
                  setFavoritePublishers(arr);
                  setDragIndex(null);
                }}
                className={`card-nippur rounded-2xl p-4 flex items-center gap-4 cursor-grab active:cursor-grabbing transition-all ${
                  dragIndex === i ? 'opacity-50 scale-95' : ''
                }`}
              >
                <GripVertical size={18} className="text-clay-dark flex-shrink-0" />
                <div className="w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={pub.logo} alt={pub.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-clay-light font-bold text-sm">{pub.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={10} className="text-gold-antique fill-gold-antique" />
                    <span className="text-clay-dark text-xs">{pub.rating}</span>
                    <span className="text-clay-dark text-xs">· {pub.booksCount} كتاب</span>
                  </div>
                </div>
                <Link href={`/categories/${pub.id}`}
                  className="p-2 glass rounded-xl text-clay-dark hover:text-gold-antique transition-colors">
                  <ChevronLeft size={16} />
                </Link>
              </div>
            ))}
          </div>
          <button className="mt-4 btn-outline-gold flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm">
            <Plus size={15} /> إضافة مكتبة مفضلة
          </button>
        </div>
      )}

      {/* ===== WALLET ===== */}
      {activeTab === 'wallet' && (
        <div className="animate-fadeUp space-y-5">
          {/* Balance Card */}
          <div className="relative rounded-3xl overflow-hidden p-6"
            style={{
              background: 'linear-gradient(135deg, #1A1208 0%, #2D2010 50%, #1A1208 100%)',
              border: '1px solid rgba(201,168,76,0.4)',
              boxShadow: '0 0 40px rgba(201,168,76,0.1)',
            }}>
            <div className="absolute top-3 right-4 text-gold-antique/20 text-6xl font-display">𒀭</div>
            <p className="text-clay-dark text-sm mb-2">الرصيد المتاح</p>
            <p className="text-gold-antique font-black text-5xl mb-1">
              {new Intl.NumberFormat('ar-IQ').format(walletBalance)}
            </p>
            <p className="text-clay-dark text-sm">دينار عراقي</p>
            <button className="mt-5 btn-gold px-6 py-2.5 rounded-2xl text-sm font-bold inline-flex items-center gap-2">
              <Plus size={15} /> شحن الرصيد
            </button>
          </div>

          {/* Transactions */}
          <div className="card-nippur rounded-2xl p-5">
            <h3 className="text-clay-light font-bold mb-4">سجل المعاملات</h3>
            <div className="space-y-3">
              {WALLET_TX.map((tx, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gold-border/20 last:border-0">
                  <div>
                    <p className="text-clay-light text-sm">{tx.label}</p>
                    <p className="text-clay-dark text-xs">{tx.date}</p>
                  </div>
                  <span className={`font-black text-base ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.amount > 0 ? '+' : ''}{new Intl.NumberFormat('ar-IQ').format(tx.amount)} د.ع
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== SETTINGS ===== */}
      {activeTab === 'settings' && (
        <div className="animate-fadeUp space-y-4">
          {[
            { icon: User, label: 'الاسم الكامل', value: 'محمد القارئ', type: 'text' },
            { icon: Bell, label: 'الإشعارات', value: 'مفعّلة', type: 'toggle' },
            { icon: MapPin, label: 'عناوين التوصيل', value: '2 عنوان', type: 'link' },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card-nippur rounded-2xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl glass-gold border border-gold-border flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-gold-antique" />
                </div>
                <div className="flex-1">
                  <p className="text-clay-dark text-xs">{s.label}</p>
                  <p className="text-clay-light text-sm font-bold">{s.value}</p>
                </div>
                <ChevronLeft size={16} className="text-clay-dark" />
              </div>
            );
          })}

          <div className="card-nippur rounded-2xl p-4">
            <h3 className="text-clay-light font-bold mb-4 flex items-center gap-2">
              <MapPin size={16} className="text-gold-antique" /> عناوين التوصيل
            </h3>
            {['المنزل 🏠 — الكرادة، شارع الجامعة', 'العمل 🏢 — الكرخ، شارع 14 رمضان'].map(addr => (
              <div key={addr} className="glass rounded-xl p-3 mb-2 border border-gold-border/20">
                <p className="text-clay-light text-sm">{addr}</p>
              </div>
            ))}
            <button className="btn-outline-gold flex items-center gap-2 text-xs px-4 py-2 rounded-xl mt-2">
              <Plus size={12} /> إضافة عنوان
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
