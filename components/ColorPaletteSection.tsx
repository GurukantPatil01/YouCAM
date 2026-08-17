'use client';

import React from 'react';
import { ColorRecommendation } from '@/lib/recommendation/types';
import { ArrowRight } from 'lucide-react';

interface ColorPaletteSectionProps {
  colors: ColorRecommendation[];
  onProceedToOutfits: () => void;
}

export function ColorPaletteSection({ colors, onProceedToOutfits }: ColorPaletteSectionProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-[#0F172A] space-y-10">
      
      <div className="text-center space-y-3">
        <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
          Step 03 / 04
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl font-extrabold">
          Colors that complement you
        </h2>
        <p className="text-[#0F172A]/80 font-medium max-w-xl mx-auto text-sm sm:text-base">
          MirrorFit recommendation layer translating your YouCam Skin AI profile into personalized palette harmony.
        </p>
      </div>

      {/* Grid of Color Swatches */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {colors.map((color) => (
          <div
            key={color.name}
            className="bg-white border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl p-6 space-y-4 hover:translate-y-[-2px] transition-transform"
          >
            {/* Large Visual Swatch */}
            <div
              className="w-full h-32 rounded-xl border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] relative flex items-end p-4"
              style={{ backgroundColor: color.hex }}
            >
              <span
                className="px-2.5 py-0.5 border border-[#0F172A] font-mono text-[10px] font-bold uppercase"
                style={{
                  backgroundColor: color.accentTextHex === '#000000' ? '#FFFFFF' : '#0F172A',
                  color: color.accentTextHex === '#000000' ? '#000000' : '#FFFFFF',
                }}
              >
                {color.hex}
              </span>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-bold">{color.name}</h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[#E2D5F8] border border-[#0F172A]">
                  {color.matchRating}
                </span>
              </div>

              <p className="text-xs text-[#0F172A]/80 font-normal leading-relaxed">
                {color.explanation}
              </p>
            </div>

          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="bg-[#FFF9F0] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-serif text-2xl font-bold">Ready to see these colors in action?</h4>
          <p className="text-xs text-[#0F172A]/80 font-normal">Explore 3 curated outfits or upload your own garment.</p>
        </div>

        <button
          onClick={onProceedToOutfits}
          className="w-full sm:w-auto px-8 py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center justify-center gap-2"
        >
          <span>Explore Recommended Outfits</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
