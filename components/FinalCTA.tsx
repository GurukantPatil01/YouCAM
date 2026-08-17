'use client';

import React from 'react';

interface FinalCTAProps {
  onStart: () => void;
}

export function FinalCTA({ onStart }: FinalCTAProps) {
  return (
    <section className="w-full bg-[#FFF9F0] py-28 text-[#0F172A] relative overflow-hidden text-center border-b-3 border-[#0F172A]">
      
      {/* Floating cutout accessories */}
      <div className="absolute top-12 left-10 w-32 aspect-square bg-white border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl p-1 pointer-events-none rotate-[-6deg]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80"
          alt="Sunglasses accessory"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      <div className="absolute bottom-12 right-10 w-36 aspect-square bg-[#D4FF00] border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl p-1 pointer-events-none rotate-[8deg]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80"
          alt="Handbag accessory"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 space-y-8 relative z-10">
        
        <h2 className="font-serif text-6xl sm:text-8xl font-extrabold tracking-tight uppercase leading-[0.88]">
          READY TO <br />
          <span className="inline-block px-4 py-1 bg-[#D4FF00] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rotate-[-1deg] text-[#0F172A]">
            FIND YOUR FIT?
          </span>
        </h2>

        <p className="text-lg sm:text-2xl font-medium text-[#0F172A]/90 max-w-lg mx-auto">
          Stop guessing. Discover colors and outfits that feel like you.
        </p>

        <div className="pt-4">
          <button
            onClick={onStart}
            className="px-10 py-5 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.25em] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all inline-flex items-center gap-3 group"
          >
            <span>Discover My Style</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

      </div>

    </section>
  );
}
