import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/ui/Navbar';
import FloatingCart from '@/components/ui/FloatingCart';

export const metadata: Metadata = {
  title: 'نيپور — متجر الكتاب الفاخر',
  description: 'منصة نيپور لبيع الكتب — وسيط فاخر يربط دور النشر والمكتبات بالقراء. تسوق من أرقى الكتب العربية والمترجمة مع توصيل سريع.',
  keywords: ['كتب', 'مكتبة', 'دار نشر', 'روايات', 'شراء كتب', 'نيپور'],
  openGraph: {
    title: 'نيپور — متجر الكتاب الفاخر',
    description: 'اكتشف آلاف الكتب المنتقاة من أفضل دور النشر العربية',
    locale: 'ar_AE',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <FloatingCart />
          <footer className="border-t border-gold-border mt-16 py-12 text-center">
            <div className="max-w-7xl mx-auto px-4">
              <div className="cuneiform-divider mb-6">
                <span className="text-clay-dark text-sm">𒀭 𒈗 𒂗 𒆳 𒌷</span>
              </div>
              <p className="gold-shimmer font-display text-3xl font-bold mb-2">نيپور</p>
              <p className="text-clay-dark text-sm">متجر الكتاب الفاخر · جسر بين القارئ ودور النشر</p>
              <p className="text-clay-dark/50 text-xs mt-4">© 2024 نيپور — جميع الحقوق محفوظة</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
