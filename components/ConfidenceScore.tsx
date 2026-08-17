'use client';

import React from 'react';

interface ConfidenceScoreProps {
  onStart: () => void;
}

export function ConfidenceScore({ onStart }: ConfidenceScoreProps) {
  return (
    <section className="w-full bg-[#0F172A] text-[#FFF9F0] py-24 border-b-3 border-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Giant Score (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 bg-[#D4FF00] text-[#0F172A] border-2 border-white font-mono text-xs font-bold uppercase tracking-wider">
              MirrorFit Confidence Score
            </span>

            <div className="flex items-baseline gap-4">
              <span className="font-serif text-[120px] sm:text-[160px] font-extrabold leading-none tracking-tight text-[#FFF9F0]">
                92
              </span>
              <div className="space-y-1">
                <span className="font-serif text-3xl sm:text-4xl text-[#FFF9F0]/70 block">/ 100</span>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D4FF00] block">
                  MIRRORFIT SCORE
                </span>
              </div>
            </div>

            <p className="text-lg sm:text-xl font-normal text-[#FFF9F0]/90 max-w-lg leading-relaxed pt-2">
              This look creates balanced contrast with your personalized style profile, elevating undertone radiance while maintaining structural silhouette harmony.
            </p>
          </div>

          {/* Right: Breakdown & CTA (5 cols) */}
          <div className="lg:col-span-5 bg-white text-[#0F172A] border-3 border-white shadow-[8px_8px_0px_0px_#D4FF00] rounded-2xl p-8 space-y-8">
            
            <div className="space-y-4 font-mono text-xs uppercase font-bold tracking-wider">
              <div className="flex justify-between border-b-2 border-[#0F172A] pb-3">
                <span className="text-[#0F172A]/70">Color Harmony</span>
                <span className="text-[#0F172A] px-2 py-0.5 bg-[#D4FF00] border border-[#0F172A] rounded">94 / 100</span>
              </div>
              <div className="flex justify-between border-b-2 border-[#0F172A] pb-3">
                <span className="text-[#0F172A]/70">Contrast Balance</span>
                <span className="text-[#0F172A] px-2 py-0.5 bg-[#E2D5F8] border border-[#0F172A] rounded">89 / 100</span>
              </div>
              <div className="flex justify-between border-b-2 border-[#0F172A] pb-3">
                <span className="text-[#0F172A]/70">Style Match</span>
                <span className="text-[#0F172A] px-2 py-0.5 bg-[#FFB800] border border-[#0F172A] rounded">93 / 100</span>
              </div>
            </div>

            <button
              onClick={onStart}
              className="w-full py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center justify-center gap-3 group"
            >
              <span>Try Your Look</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
