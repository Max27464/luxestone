import Link from 'next/link';
import { Gem } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center">
                <Gem className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-800">LuxeStone</span>
            </div>
            <p className="text-slate-400">Luxury redefined. Ethics included.</p>
          </div>
          <div>
            <h4 className="text-slate-800 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/shop" className="hover:text-amber-500">Collections</Link></li>
              <li><Link href="/about" className="hover:text-amber-500">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-800 font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-amber-500">FAQ</a></li>
              <li><a href="#" className="hover:text-amber-500">Shipping</a></li>
              <li><a href="#" className="hover:text-amber-500">Returns</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-800 font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {['I', 'P', 'T'].map(s => (
                <a key={s} href="#" className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 hover:text-amber-500 hover:bg-amber-50">{s}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 mt-12 pt-8 text-center text-slate-400 text-sm">
          © 2025 LuxeStone. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
