'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lock, ChevronLeft, Gem } from 'lucide-react';
import Navigation from '../../components/Navigation';
import { useCart } from '../../components/CartContext';
import { formatPrice } from '../../lib/products';

export default function CheckoutPage() {
  const { cart, getCartTotal, appliedDiscount } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map(i => ({ id: i.id, quantity: i.quantity })),
          discountPercent: appliedDiscount?.percent || 0
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (data.url) window.location.href = data.url;
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Navigation />
        <section className="pt-24 pb-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Gem className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-800 mb-2">Your bag is empty</h2>
            <Link href="/shop" className="inline-block px-6 py-3 bg-amber-500 text-white font-bold rounded-xl mt-4">Shop Now</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navigation />
      <section className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4">
          <Link href="/shop" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-8">
            <ChevronLeft className="w-4 h-4" /> Continue Shopping
          </Link>

          <h1 className="text-3xl font-bold text-slate-800 mb-8">Checkout</h1>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Order Summary</h2>
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="text-slate-800 font-medium">{item.name}</h3>
                    <p className="text-slate-400 text-sm">Qty: {item.quantity}</p>
                    <p className="text-amber-600 font-semibold">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-4">
              {appliedDiscount && (
                <div className="flex justify-between text-sm text-green-600 mb-2">
                  <span>Discount ({appliedDiscount.code})</span>
                  <span>-{appliedDiscount.percent * 100}%</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-bold">
                <span className="text-slate-800">Total</span>
                <span className="text-amber-600">{formatPrice(getCartTotal())}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <p className="text-slate-500 text-sm mb-6">You'll be redirected to Stripe's secure checkout.</p>
            {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">{error}</div>}
            <button onClick={handleCheckout} disabled={loading}
              className={`w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg ${loading ? 'opacity-75' : ''}`}>
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Redirecting...</>
              ) : (
                <><Lock className="w-5 h-5" /> Pay with Stripe • {formatPrice(getCartTotal())}</>
              )}
            </button>
            <p className="text-center text-slate-400 text-xs mt-4 flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" /> Secured by Stripe
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
