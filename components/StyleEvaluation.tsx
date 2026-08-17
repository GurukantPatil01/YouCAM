'use client';

import React from 'react';
import { StyleMatchEvaluation, OutfitItem } from '@/lib/recommendation/types';
import { YouCamSkinAnalysisResult } from '@/lib/youcam/types';
import { Sparkles, ShoppingBag } from 'lucide-react';

interface StyleEvaluationProps {
  evaluation: StyleMatchEvaluation;
  outfit: OutfitItem;
  skinResult: YouCamSkinAnalysisResult;
  onProceedToMirror: () => void;
  onShopNow: () => void;
}

export function StyleEvaluation({
  evaluation,
  outfit,
  skinResult,
  onProceedToMirror,
  onShopNow,
}: StyleEvaluationProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-[#0F172A] space-y-10">
      
      <div className="text-center space-y-3">
        <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
          MirrorFit Style Evaluation
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl font-extrabold">
          Your best match
        </h2>
        <p className="text-xs font-mono font-bold text-[#0F172A]/70">
          Algorithmic breakdown evaluating color harmony, skin undertone, and contrast balance.
        </p>
      </div>

      {/* Main Score & Metric Breakdown */}
      <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-8 sm:p-10 space-y-8">
        
        {/* Overall Score */}
        <div className="text-center space-y-2 pb-6 border-b-2 border-[#0F172A]">
          <span className="text-xs uppercase font-mono font-bold text-[#0F172A]/70">MirrorFit Style Match</span>
          <div className="flex items-baseline justify-center gap-2">
            <span className="font-serif text-7xl sm:text-8xl font-extrabold text-[#0F172A]">
              {evaluation.overallScore}
            </span>
            <span className="text-2xl text-[#0F172A]/60 font-serif">/ 100</span>
          </div>
          <div className="inline-block px-4 py-1 bg-[#D4FF00] border-2 border-[#0F172A] text-[#0F172A] text-xs font-mono font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#0F172A]">
            {evaluation.ratingLabel}
          </div>
        </div>

        {/* 3 Metric Breakdown Bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-4 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-xl space-y-2">
            <div className="flex justify-between text-xs font-mono font-bold">
              <span className="text-[#0F172A]">Color Harmony</span>
              <span className="px-2 py-0.5 bg-[#D4FF00] border border-[#0F172A]">{evaluation.colorHarmony} / 100</span>
            </div>
            <div className="w-full h-3 bg-white border-2 border-[#0F172A] rounded-full overflow-hidden">
              <div className="h-full bg-[#0F172A] rounded-full" style={{ width: `${evaluation.colorHarmony}%` }} />
            </div>
          </div>

          <div className="p-4 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-xl space-y-2">
            <div className="flex justify-between text-xs font-mono font-bold">
              <span className="text-[#0F172A]">Contrast Balance</span>
              <span className="px-2 py-0.5 bg-[#E2D5F8] border border-[#0F172A]">{evaluation.contrastScore} / 100</span>
            </div>
            <div className="w-full h-3 bg-white border-2 border-[#0F172A] rounded-full overflow-hidden">
              <div className="h-full bg-[#0F172A] rounded-full" style={{ width: `${evaluation.contrastScore}%` }} />
            </div>
          </div>

          <div className="p-4 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-xl space-y-2">
            <div className="flex justify-between text-xs font-mono font-bold">
              <span className="text-[#0F172A]">Style Compatibility</span>
              <span className="px-2 py-0.5 bg-[#FFB800] border border-[#0F172A]">{evaluation.styleCompatibility} / 100</span>
            </div>
            <div className="w-full h-3 bg-white border-2 border-[#0F172A] rounded-full overflow-hidden">
              <div className="h-full bg-[#0F172A] rounded-full" style={{ width: `${evaluation.styleCompatibility}%` }} />
            </div>
          </div>

        </div>

        {/* Rationale: WHY THIS WORKS */}
        <div className="bg-[#FFF9F0] p-6 rounded-xl border-2 border-[#0F172A] space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#0F172A]" />
            <h3 className="font-serif text-2xl font-bold">Why this works</h3>
          </div>

          <p className="text-sm text-[#0F172A] font-normal leading-relaxed">
            {evaluation.whyItWorksSummary}
          </p>

          {/* Rationale Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {evaluation.highlights.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white border border-[#0F172A] font-mono text-xs font-bold shadow-[2px_2px_0px_0px_#0F172A]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t-2 border-[#0F172A]">
          <button
            onClick={onProceedToMirror}
            className="w-full sm:w-auto px-8 py-4 bg-[#E2D5F8] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center justify-center gap-2"
          >
            <span>View AI Style Mirror →</span>
          </button>

          <button
            onClick={onShopNow}
            className="w-full sm:w-auto px-8 py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-[#0F172A]" />
            <span>Shop This Look ({outfit.price})</span>
          </button>
        </div>

      </div>

    </div>
  );
}
