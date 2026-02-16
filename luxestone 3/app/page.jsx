import Link from 'next/link';
import { Sparkles, Heart, Shield, Award, ChevronRight, Star, Gem } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../lib/products';

const testimonials = [
  { name: 'Emma R.', role: 'Bride', text: "My ring is stunning. No one can tell it's not a diamond!", rating: 5, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
  { name: 'Jessica M.', role: 'Anniversary', text: 'The tennis bracelet exceeded all expectations.', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  { name: 'Michael T.', role: 'Proposal', text: "She said yes! Love that it's ethically sourced.", rating: 5, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-amber-50/50 via-white to-slate-50">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200/50 rounded-full text-sm text-amber-700 mb-8">
            <Sparkles className="w-4 h-4" />
            <span>GRA Certified Moissanite</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-slate-800 tracking-tight mb-4">
            Brilliance Beyond<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">Diamonds.</span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10">
            Discover lab-created moissanite jewelry that outshines diamonds. Ethical luxury without compromise.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25">
              Shop Collection <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/about" className="px-8 py-4 border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50">
              Learn More
            </Link>
          </div>

          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {[
              { icon: Sparkles, label: '2.4x', sub: 'More Brilliance' },
              { icon: Shield, label: 'Lifetime', sub: 'Warranty' },
              { icon: Award, label: 'GRA', sub: 'Certified' },
              { icon: Heart, label: '100%', sub: 'Ethical' }
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-amber-50 border border-amber-200/50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <s.icon className="w-6 h-6 text-amber-600" />
                </div>
                <div className="text-2xl font-bold text-slate-800">{s.label}</div>
                <div className="text-sm text-slate-400">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-800 text-center mb-16">Why LuxeStone?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: 'Ethical', desc: 'Lab-created, zero environmental impact', color: 'from-rose-400 to-pink-500' },
              { icon: Sparkles, title: 'Brilliant', desc: 'More fire than traditional diamonds', color: 'from-amber-400 to-amber-500' },
              { icon: Shield, title: 'Lifetime Warranty', desc: 'Every piece guaranteed forever', color: 'from-blue-400 to-blue-500' },
              { icon: Award, title: 'GRA Certified', desc: 'Authentic certification included', color: 'from-violet-400 to-purple-500' }
            ].map((b, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${b.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <b.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{b.title}</h3>
                <p className="text-slate-500">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-800 text-center mb-4">Bestsellers</h2>
          <p className="text-slate-500 text-center mb-16">Our most loved pieces</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="text-center mt-12">
            <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-bold rounded-xl">
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-800 text-center mb-16">Love Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-slate-600 mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-100" />
                  <div>
                    <div className="text-slate-800 font-medium">{t.name}</div>
                    <div className="text-amber-600 text-sm">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
