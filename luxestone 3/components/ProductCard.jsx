'use client';

import { Heart } from 'lucide-react';
import { formatPrice } from '../lib/products';
import { useCart } from './CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white border border-slate-100 rounded-2xl overflow-hidden hover:border-amber-200 hover:shadow-xl transition-all">
      <div className="aspect-square bg-slate-100 overflow-hidden relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/90 flex items-center justify-center">
            <span className="text-slate-500 font-medium">Sold Out</span>
          </div>
        )}
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-slate-400 hover:text-rose-500">
          <Heart className="w-5 h-5" />
        </button>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-800 mb-1">{product.name}</h3>
        <p className="text-slate-400 text-sm mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-amber-600">{formatPrice(product.price)}</span>
          <button onClick={() => product.inStock && addToCart(product)} disabled={!product.inStock}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${product.inStock ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/20' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
            {product.inStock ? 'Add to Bag' : 'Sold Out'}
          </button>
        </div>
      </div>
    </div>
  );
}
