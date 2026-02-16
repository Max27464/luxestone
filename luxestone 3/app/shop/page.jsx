'use client';

import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { products } from '../../lib/products';

export default function ShopPage() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  return (
    <main className="min-h-screen bg-slate-50">
      <Navigation />
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Collections</h1>
          <p className="text-slate-500 mb-8">Discover your perfect piece</p>
          
          <div className="flex flex-wrap gap-3 mb-8">
            {['all', 'rings', 'earrings', 'necklaces', 'bracelets'].map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === cat ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg' : 'bg-white text-slate-500 border border-slate-200'}`}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
