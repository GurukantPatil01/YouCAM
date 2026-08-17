'use client';

import React from 'react';

interface HeroProps {
  onStart: () => void;
}

export function Hero({ onStart }: HeroProps) {
  return (
    <section className="w-full bg-[#FFF9F0] pt-12 pb-16 text-[#0F172A] relative overflow-hidden border-b-3 border-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Top Neo-Brutalist Sticker Badge */}
        <div className="flex justify-center sm:justify-start mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E2D5F8] border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A]" />
            <span>YOUCAM SKIN AI × APPAREL VTO INTEGRATION</span>
          </div>
        </div>

        {/* Hero Headline */}
        <div className="w-full text-center sm:text-left space-y-4">
          <h1 className="font-serif text-[56px] sm:text-[96px] lg:text-[125px] font-extrabold leading-[0.88] tracking-[-0.03em] uppercase text-[#0F172A]">
            SEE WHAT <br />
            <span className="inline-block px-4 py-1 bg-[#D4FF00] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rotate-[-1deg] text-[#0F172A]">
              SUITS YOU.
            </span>
          </h1>
        </div>

        {/* Supporting Copy & Tactile Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-8 border-t-3 border-[#0F172A]">
          
          <p className="max-w-xl text-base sm:text-xl text-[#0F172A]/90 font-medium leading-relaxed">
            Stop guessing what looks good on you. MirrorFit combines AI skin intelligence with virtual try-on to help you discover colors and outfits that complement your look — before you buy.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center justify-center gap-3 group"
            >
              <span>Discover My Style</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
