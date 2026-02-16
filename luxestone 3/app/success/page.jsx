'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Check, Package, Mail } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { useCart } from '../../components/CartContext';

export default function SuccessPage() {
  const { clearCart } = useCart();
  useEffect(() => { clearCart(); }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <Navigation />
      <section className="pt-24 pb-16 min-h-[80vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Check className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Thank You!</h1>
          <p className="text-slate-500 mb-8">Your order was successful. We're preparing your jewelry with care.</p>
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8 text-left">
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">Confirmation Email</h3>
                  <p className="text-sm text-slate-500">You'll receive order details shortly</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">Shipping Updates</h3>
                  <p className="text-sm text-slate-500">Tracking info when your order ships</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="px-8 py-3 bg-amber-500 text-white font-bold rounded-xl">Continue Shopping</Link>
            <Link href="/" className="px-8 py-3 border border-slate-200 text-slate-700 font-medium rounded-xl">Home</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
