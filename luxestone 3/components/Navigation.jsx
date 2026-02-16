'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, X, Gem } from 'lucide-react';
import { useCart } from './CartContext';
import CartSidebar from './CartSidebar';

export default function Navigation() {
  const { getCartCount, setIsCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-amber-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-400/25">
                <Gem className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">LuxeStone</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-800">Home</Link>
              <Link href="/shop" className="text-sm font-medium text-slate-500 hover:text-slate-800">Collections</Link>
              <Link href="/about" className="text-sm font-medium text-slate-500 hover:text-slate-800">About</Link>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setIsCartOpen(true)} className="relative p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg">
                <ShoppingCart className="w-5 h-5" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </button>
              <button className="md:hidden p-2 text-slate-500" onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4">
            <Link href="/" className="block py-2 text-slate-600" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/shop" className="block py-2 text-slate-600" onClick={() => setMobileOpen(false)}>Collections</Link>
            <Link href="/about" className="block py-2 text-slate-600" onClick={() => setMobileOpen(false)}>About</Link>
          </div>
        )}
      </nav>
      <CartSidebar />
    </>
  );
}
