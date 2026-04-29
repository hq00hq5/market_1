'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Bell, Wallet, User, Menu, X, MapPin } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { searchBooks } from '@/lib/mockData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<ReturnType<typeof searchBooks>>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const router = useRouter();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (query.length >= 2) {
      setSuggestions(searchBooks(query).slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/?search=${encodeURIComponent(query)}`);
      setSuggestions([]);
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-dark shadow-gold-sm py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-antique to-gold-light flex items-center justify-center shadow-gold-sm group-hover:shadow-gold transition-shadow duration-300">
                <span className="text-royal-black font-display font-bold text-lg leading-none">𒀭</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="gold-shimmer font-display text-2xl font-bold tracking-wide">نيپور</span>
              <p className="text-clay-dark text-xs -mt-1 font-body">متجر الكتاب الفاخر</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 relative">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="ابحث عن كتاب، مؤلف، أو دار نشر..."
                  className="input-nippur w-full rounded-2xl py-2.5 pr-4 pl-12 text-sm"
                  style={{ direction: 'rtl' }}
                />
                <button
                  type="submit"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-dim hover:text-gold-antique transition-colors"
                >
                  <Search size={18} />
                </button>
              </div>
            </form>

            {/* Search Suggestions */}
            {suggestions.length > 0 && (
              <div className="absolute top-full right-0 left-0 mt-2 glass-dark rounded-2xl border border-gold-border overflow-hidden z-50 animate-slideDown">
                {suggestions.map(book => (
                  <Link
                    key={book.id}
                    href={`/book/${book.id}`}
                    onClick={() => { setSuggestions([]); setQuery(''); }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gold-subtle transition-colors cursor-pointer"
                  >
                    <div className="w-8 h-10 rounded-md overflow-hidden flex-shrink-0">
                      <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-clay-light text-sm font-semibold">{book.title}</p>
                      <p className="text-clay-dark text-xs">{book.author} · {book.publisherName}</p>
                    </div>
                    <div className="mr-auto text-gold-antique text-sm font-bold">
                      {(book.price / 1000).toFixed(0)}ك
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Location */}
          <button className="hidden md:flex items-center gap-1.5 text-clay-dark hover:text-gold-antique transition-colors text-xs flex-shrink-0">
            <MapPin size={14} className="text-gold-antique" />
            <span>بغداد</span>
          </button>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl hover:bg-gold-subtle transition-colors text-clay-dark hover:text-gold-antique">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-gold-antique rounded-full animate-pulse-gold" />
            </button>

            <Link
              href="/profile?tab=wallet"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl glass-gold text-gold-antique text-sm font-semibold hover:shadow-gold-sm transition-all"
            >
              <Wallet size={16} />
              <span>250,000</span>
            </Link>

            <Link
              href="/auth"
              className="p-2 rounded-xl hover:bg-gold-subtle transition-colors text-clay-dark hover:text-gold-antique"
            >
              <User size={20} />
            </Link>

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-gold-subtle transition-colors text-clay-dark"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 mt-3 border-t border-gold-border pt-2">
          {[
            { href: '/', label: 'الرئيسية' },
            { href: '/categories', label: 'الأقسام' },
            { href: '/categories?tab=publishers', label: 'المكتبات' },
            { href: '/tracking', label: 'تتبع طلبي' },
            { href: '/cart', label: `السلة${totalItems > 0 ? ` (${totalItems})` : ''}` },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-xl text-sm font-medium text-clay-dark hover:text-gold-antique hover:bg-gold-subtle transition-all duration-200"
            >
              {link.label}
            </Link>
          ))}
          <div className="mr-auto flex items-center gap-2">
            <span className="text-clay-dark text-xs">𒀭 𒈗 𒂗 𒆳</span>
          </div>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="md:hidden glass-dark rounded-2xl mt-3 p-4 animate-slideDown border border-gold-border">
            {[
              { href: '/', label: 'الرئيسية' },
              { href: '/categories', label: 'الأقسام' },
              { href: '/tracking', label: 'تتبع طلبي' },
              { href: '/cart', label: `السلة (${totalItems})` },
              { href: '/profile', label: 'حسابي' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-clay-light hover:text-gold-antique hover:bg-gold-subtle transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
