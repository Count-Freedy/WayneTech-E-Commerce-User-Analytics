'use client';

import Link from 'next/link';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery) {
      alert(`Access Denied: You do not have clearance to search for "${searchQuery}".`);
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0a0a0a]/80 border-b border-[#2d2d2d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="#f2c811" className="h-8 w-8">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.36 14.18c-1.33.67-3.05 1.07-4.86 1.07-1.81 0-3.53-.4-4.86-1.07-.46-.23-.65-.79-.42-1.25.23-.46.79-.65 1.25-.42 1.06.53 2.45.84 3.93.84 1.48 0 2.87-.31 3.93-.84.46-.23 1.02-.04 1.25.42.23.46.04 1.02-.42 1.25z"/>
                <path d="M12 4.5c-2.3 0-4.43.76-6.14 2.04 1.34-1.12 3.1-1.79 5.04-1.79h2.2c1.94 0 3.7.67 5.04 1.79C16.43 5.26 14.3 4.5 12 4.5z"/>
                <path d="M4.62 10.45l2.06 1.58c.27.21.64.21.91 0l2.06-1.58c.45-.35 1.13-.03 1.13.54v3.54c0 .35-.29.64-.64.64H6.86c-.35 0-.64-.29-.64-.64v-3.54c0-.57.68-.89 1.13-.54zM16.38 10.45l-2.06 1.58c-.27.21-.64.21-.91 0l-2.06-1.58c-.45-.35-1.13-.03-1.13.54v3.54c0 .35.29.64.64.64h3.28c.35 0 .64-.29.64-.64v-3.54c0-.57-.68-.89-1.13-.54z"/>
              </svg>
              <span className="text-xl font-bold tracking-widest uppercase text-[#e5e5e5]">Wayne<span className="text-[#f2c811]">Tech</span></span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" className="hover:text-[#f2c811] text-[#e5e5e5] px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</Link>
              <Link href="/shop" className="hover:text-[#f2c811] text-[#e5e5e5] px-3 py-2 rounded-md text-sm font-medium transition-colors">Shop Gear</Link>
              <Link href="/shop" className="hover:text-[#f2c811] text-[#e5e5e5] px-3 py-2 rounded-md text-sm font-medium transition-colors">Vehicles</Link>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center animate-in fade-in slide-in-from-right-4">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search classified database..." 
                  className="bg-[#141414] border border-[#2d2d2d] text-white px-3 py-1 text-sm focus:outline-none focus:border-[#f2c811] w-48"
                  autoFocus
                />
                <button type="button" onClick={() => setIsSearchOpen(false)} className="text-[#888888] hover:text-[#f2c811] ml-2">
                  <X size={20} />
                </button>
              </form>
            ) : (
              <button onClick={() => setIsSearchOpen(true)} className="text-[#888888] hover:text-[#f2c811] transition-colors">
                <Search size={20} />
              </button>
            )}
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-[#888888] hover:text-[#f2c811] transition-colors relative"
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#f2c811] text-black text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <div className="md:hidden flex items-center">
              <button className="text-[#888888] hover:text-[#f2c811]">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
