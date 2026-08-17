'use client';

import React from 'react';
import { OutfitItem } from '@/lib/recommendation/types';
import { VTOResult } from '@/lib/youcam/types';
import { VirtualStudioCanvas } from './VirtualStudioCanvas';
import { ArrowRight } from 'lucide-react';

interface VirtualTryOnSectionProps {
  isGenerating: boolean;
  userImage: string | null;
  selectedOutfit: OutfitItem | null;
  vtoResult: VTOResult | null;
  savedTryOns: VTOResult[];
  onSelectSavedTryOn: (result: VTOResult) => void;
  onProceedToEvaluation: () => void;
}

export function VirtualTryOnSection({
  isGenerating,
  userImage,
  selectedOutfit,
  vtoResult,
  savedTryOns,
  onSelectSavedTryOn,
  onProceedToEvaluation,
}: VirtualTryOnSectionProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-[#0F172A] space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#0F172A]">
          YouCam Apparel Virtual Try-On Studio
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl font-extrabold">
          Interactive Dressing Studio
        </h2>
        <p className="text-xs font-mono font-bold text-[#0F172A]/70">
          Click any garment in the canvas grid to see the model try it on using YouCam VTO AI
        </p>
      </div>

      {/* Retro Paint Canvas Studio */}
      <VirtualStudioCanvas
        personImage={userImage || vtoResult?.tryOnImageUrl || null}
        onTryOnGarment={() => {}}
      />

      {/* Action Footer */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onProceedToEvaluation}
          className="px-8 py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center gap-2"
        >
          <span>View Final Style Evaluation →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
