import { Sparkles, Heart, Shield, Award, Gem } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <section className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200/50 rounded-full text-sm text-amber-700 mb-6">
              <Gem className="w-4 h-4" />
              <span>Our Story</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">
              Redefining Luxury,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">One Stone at a Time</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              We believe luxury shouldn't cost the earth. That's why we craft stunning moissanite jewelry that rivals diamonds—without the ethical concerns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">What is Moissanite?</h2>
              <p className="text-slate-600 mb-4">
                First discovered in 1893 in a meteor crater, moissanite is now created in labs, ensuring each stone is flawless and ethically sourced.
              </p>
              <p className="text-slate-600">
                With more brilliance than diamond and nearly the same hardness (9.25 Mohs), it's perfect for everyday wear.
              </p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-8">
              <h3 className="font-semibold text-slate-800 mb-4">Moissanite vs Diamond</h3>
              <div className="space-y-3">
                <div className="flex justify-between"><span className="text-slate-600">Brilliance</span><span className="text-amber-600 font-medium">2.4x more fire</span></div>
                <div className="flex justify-between"><span className="text-slate-600">Hardness</span><span className="text-amber-600 font-medium">9.25/10</span></div>
                <div className="flex justify-between"><span className="text-slate-600">Price</span><span className="text-amber-600 font-medium">90% less</span></div>
                <div className="flex justify-between"><span className="text-slate-600">Origin</span><span className="text-amber-600 font-medium">Lab-created</span></div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-4 gap-6 mb-20">
            {[
              { icon: Heart, title: 'Ethical' },
              { icon: Sparkles, title: 'Brilliant' },
              { icon: Shield, title: 'Durable' },
              { icon: Award, title: 'Certified' }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 bg-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-slate-800">{item.title}</h3>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Promise</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-6">
              Every LuxeStone piece comes with a lifetime warranty, GRA certification, and 30-day satisfaction guarantee.
            </p>
            <div className="flex items-center justify-center gap-2 text-amber-400">
              <Gem className="w-5 h-5" />
              <span className="font-medium">Free shipping on all orders</span>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
