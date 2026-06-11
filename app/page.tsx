'use client';

import { useState } from 'react';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center text-black font-bold">♞</div>
            <div>
              <div className="font-semibold text-xl tracking-tight">TradeRoute</div>
              <div className="text-xs text-zinc-500 -mt-1">by Strateva LLC</div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-amber-400 transition-colors">How it Works</a>
            <a href="#about" className="hover:text-amber-400 transition-colors">For Businesses</a>
            {isLoggedIn ? (
              <button className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-black rounded-lg font-medium transition-colors">Dashboard</button>
            ) : (
              <button onClick={() => setIsLoggedIn(true)} className="px-6 py-2 bg-white hover:bg-zinc-100 text-black rounded-lg font-medium transition-colors">Get Started</button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-zinc-900 px-4 py-1.5 rounded-full mb-6 border border-zinc-800">
            <span className="text-amber-400">♞</span>
            <span className="text-sm font-medium">Strategic Partnerships Made Simple</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6">
            Connect. Partner.<br />Grow Together.
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
            TradeRoute matches small businesses with complementary partners based on needs, strengths, and goals.
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => setIsLoggedIn(true)} className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black rounded-xl text-lg font-semibold transition-all active:scale-[0.985]">
              Join the Network
            </button>
            <button className="px-8 py-4 border border-zinc-700 hover:bg-zinc-900 rounded-xl text-lg font-medium transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Built for Small Business Growth</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🔍', title: 'Smart Matching', desc: 'AI-powered recommendations based on your business profile and needs.' },
              { icon: '🤝', title: 'Partnership Requests', desc: 'Send and receive secure partnership proposals.' },
              { icon: '📊', title: 'Business Dashboard', desc: 'Track opportunities, messages, and partnership progress.' }
            ].map((feature, i) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/50 transition-colors group">
                <div className="text-4xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-amber-400 transition-colors">{feature.title}</h3>
                <p className="text-zinc-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-12 text-center text-zinc-500 text-sm">
        © {new Date().getFullYear()} Strateva LLC • TradeRoute Partner Portal
      </footer>
    </div>
  );
}