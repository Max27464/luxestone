'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, Check, Gem } from 'lucide-react';
import { useCart } from './CartContext';
import { formatPrice } from '../lib/products';

export default function CartSidebar() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, getCartTotal, appliedDiscount, applyDiscountCode } = useCart();
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState(false);

  const handleApply = () => {
    const success = applyDiscountCode(code);
    setCodeError(!success);
    if (success) setCode('');
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      <div className="relative w-full max-w-md bg-white h-full overflow-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-slate-100 p-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Shopping Bag</h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <Gem className="w-12 h-12 text-slate-200 mx-auto mb-3" />
              <p className="text-slate-400">Your bag is empty</p>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 bg-slate-50 rounded-xl p-3">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="text-slate-800 font-medium text-sm">{item.name}</h3>
                    <p className="text-amber-600 font-semibold">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-slate-800 w-8 text-center font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </button>
                      <button onClick={() => removeFromCart(item.id)} className="ml-auto p-1.5 text-red-400 hover:text-red-500 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="border-t border-slate-100 pt-4">
                <div className="flex gap-2">
                  <input type="text" placeholder="Promo code" value={code} onChange={(e) => { setCode(e.target.value); setCodeError(false); }}
                    className={`flex-1 px-3 py-2 bg-white border ${codeError ? 'border-red-300' : 'border-slate-200'} rounded-lg text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400`} />
                  <button onClick={handleApply} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">Apply</button>
                </div>
                {appliedDiscount && (
                  <div className="flex items-center gap-2 mt-2 text-green-600 text-sm">
                    <Check className="w-4 h-4" />
                    {appliedDiscount.code} ({(appliedDiscount.percent * 100)}% off)
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="text-slate-800">{formatPrice(getCartTotal())}</span>
                </div>
                <Link href="/checkout" onClick={() => setIsCartOpen(false)}
                  className="block w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-xl text-center shadow-lg shadow-amber-500/25">
                  Checkout
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
