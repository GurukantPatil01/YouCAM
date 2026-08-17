'use client';

import React from 'react';

interface ProductPreviewProps {
  onStart: () => void;
}

export function ProductPreview({ onStart }: ProductPreviewProps) {
  return (
    <section className="w-full bg-[#FFF9F0] py-24 text-[#0F172A] border-b-3 border-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
            Product Showcase
          </span>
          <h2 className="font-serif text-5xl sm:text-7xl font-extrabold tracking-tight uppercase leading-[0.9]">
            EXPLORE THE <br />
            <span className="inline-block px-3 py-0.5 bg-[#D4FF00] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A]">
              AI MIRROR.
            </span>
          </h2>
        </div>

        {/* 3 Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Screen 01 */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-8 space-y-6 flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
                Screen 01
              </span>
              <h3 className="font-serif text-3xl font-bold">YOUR STYLE PROFILE</h3>
              <p className="text-xs text-[#0F172A]/80 font-normal leading-relaxed">
                Derived directly from YouCam Skin AI complexion uniformity and undertone diagnostics.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 bg-[#0F172A] text-[#FFF9F0] font-mono text-xs uppercase tracking-wider font-bold rounded">WARM</span>
                <span className="px-3 py-1 bg-[#0F172A] text-[#FFF9F0] font-mono text-xs uppercase tracking-wider font-bold rounded">RICH</span>
                <span className="px-3 py-1 bg-[#0F172A] text-[#FFF9F0] font-mono text-xs uppercase tracking-wider font-bold rounded">BALANCED</span>
              </div>
            </div>

            <div className="p-3 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold rounded-lg">
              ✓ Complexion Clarity: 89 / 100
            </div>
          </div>

          {/* Screen 02 */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-8 space-y-6 flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
                Screen 02
              </span>
              <h3 className="font-serif text-3xl font-bold">COLORS MADE FOR YOU</h3>
              <p className="text-xs text-[#0F172A]/80 font-normal leading-relaxed">
                Personalized color palette engineered to complement skin warmth and undertone definition.
              </p>

              <div className="grid grid-cols-5 gap-1.5 pt-2">
                <div className="h-10 bg-[#556B2F] border border-[#0F172A] rounded text-white flex items-center justify-center font-mono text-[9px] font-bold">OLIVE</div>
                <div className="h-10 bg-[#B7410E] border border-[#0F172A] rounded text-white flex items-center justify-center font-mono text-[9px] font-bold">RUST</div>
                <div className="h-10 bg-[#C19A6B] border border-[#0F172A] rounded text-black flex items-center justify-center font-mono text-[9px] font-bold">CAMEL</div>
                <div className="h-10 bg-[#1B263B] border border-[#0F172A] rounded text-white flex items-center justify-center font-mono text-[9px] font-bold">NAVY</div>
                <div className="h-10 bg-[#F5F2EB] border border-[#0F172A] rounded text-black flex items-center justify-center font-mono text-[9px] font-bold">CREAM</div>
              </div>
            </div>

            <div className="p-3 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold rounded-lg">
              ✓ 7 Harmonious Swatches Generated
            </div>
          </div>

          {/* Screen 03 */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-8 space-y-6 flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-[#FFB800] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
                Screen 03
              </span>
              <h3 className="font-serif text-3xl font-bold">YOUR MIRRORFIT SCORE</h3>
              <p className="text-xs text-[#0F172A]/80 font-normal leading-relaxed">
                Algorithmic style evaluation score validating your try-on before purchase.
              </p>

              <div className="flex items-baseline gap-2 pt-2">
                <span className="font-serif text-6xl font-extrabold">92</span>
                <span className="text-xl font-serif text-[#0F172A]/60">/ 100</span>
              </div>
              <span className="inline-block px-3 py-1 bg-[#0F172A] text-[#D4FF00] font-mono text-xs font-bold uppercase tracking-wider rounded">
                EXCELLENT MATCH
              </span>
            </div>

            <div className="p-3 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold rounded-lg">
              ✓ Validated via YouCam VTO
            </div>
          </div>

        </div>

        <div className="text-center pt-4">
          <button
            onClick={onStart}
            className="px-8 py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all inline-flex items-center gap-3 group"
          >
            <span>Test Your Appearance Profile</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

      </div>
    </section>
  );
}
