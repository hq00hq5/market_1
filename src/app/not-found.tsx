'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
      <div className="text-8xl mb-6 animate-float font-display text-gold-antique opacity-60">𒀭</div>
      <h1 className="font-display text-6xl text-clay-light font-bold mb-3">٤٠٤</h1>
      <p className="text-clay-dark text-lg mb-8">الصفحة التي تبحث عنها غير موجودة</p>
      <Link href="/" className="btn-gold px-8 py-3 rounded-2xl font-bold shadow-gold">
        العودة للرئيسية
      </Link>
    </div>
  );
}
