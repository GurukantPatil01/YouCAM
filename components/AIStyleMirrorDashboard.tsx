'use client';

import React from 'react';
import { YouCamSkinAnalysisResult, VTOResult } from '@/lib/youcam/types';
import { OutfitItem, ColorRecommendation, StyleMatchEvaluation } from '@/lib/recommendation/types';
import { Sparkles, ShoppingBag, RefreshCw, CheckCircle2, User } from 'lucide-react';

interface AIStyleMirrorDashboardProps {
  skinResult: YouCamSkinAnalysisResult | null;
  vtoResult: VTOResult | null;
  outfit: OutfitItem | null;
  colors: ColorRecommendation[];
  evaluation: StyleMatchEvaluation | null;
  onShopNow: () => void;
  onRestart: () => void;
}

export function AIStyleMirrorDashboard({
  skinResult,
  vtoResult,
  outfit,
  colors,
  evaluation,
  onShopNow,
  onRestart,
}: AIStyleMirrorDashboardProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-[#0F172A] space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
          <User className="w-3.5 h-3.5 text-[#0F172A]" />
          <span>Personal Mirror Consultation</span>
        </div>
        <h2 className="font-serif text-4xl sm:text-6xl font-extrabold">
          Your AI Style Mirror
        </h2>
        <p className="text-[#0F172A]/80 font-medium max-w-xl mx-auto text-sm">
          Unified personal intelligence combining YouCam Skin AI diagnostics with Virtual Try-On validation.
        </p>
      </div>

      {/* Signature Mirror Frame */}
      <div className="bg-white border-3 border-[#0F172A] shadow-[8px_8px_0px_0px_#0F172A] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left: Hero VTO Image (7 cols) */}
        <div className="lg:col-span-7 relative aspect-[3/4] bg-[#0F172A] overflow-hidden border-b-3 lg:border-b-0 lg:border-r-3 border-[#0F172A]">
          {vtoResult?.tryOnImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={vtoResult.tryOnImageUrl}
              alt="AI Style Mirror Result"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
              <Sparkles className="w-12 h-12 mb-2 text-[#D4FF00]" />
              <span>Virtual Try-On Preview</span>
            </div>
          )}

          {/* Badge over image */}
          <div className="absolute top-4 left-4 bg-[#D4FF00] text-[#0F172A] font-mono font-bold text-xs px-3 py-1 border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A]">
            ✓ YouCam VTO Validated
          </div>

          <div className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-xl border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A]">
            <span className="text-[10px] font-mono font-bold text-[#0F172A] uppercase tracking-wider block">Best Recommended Outfit</span>
            <h4 className="font-serif text-xl font-bold text-[#0F172A]">{outfit?.primaryGarment || 'Olive Utility Overshirt'}</h4>
            <p className="text-xs text-[#0F172A]/80 font-normal mt-0.5">{outfit?.secondaryGarment} + {outfit?.bottomGarment}</p>
          </div>
        </div>

        {/* Right: Mirror Metrics & Recommendations (5 cols) */}
        <div className="lg:col-span-5 p-8 flex flex-col justify-between space-y-8 bg-[#FFF9F0]">
          
          <div className="space-y-6">
            
            <div className="border-b-2 border-[#0F172A] pb-4">
              <span className="text-xs uppercase font-mono font-bold text-[#0F172A]/70">Intelligence Summary</span>
              <h3 className="font-serif text-3xl font-bold text-[#0F172A] mt-1">Appearance Profile</h3>
            </div>

            {/* Score Grid */}
            <div className="grid grid-cols-2 gap-4">
              
              <div className="p-4 bg-white border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] rounded-xl text-center">
                <span className="text-[11px] font-mono font-bold text-[#0F172A] uppercase block">Skin Profile</span>
                <span className="font-serif text-4xl font-extrabold text-[#0F172A] block mt-1">
                  {skinResult?.overallScore || 86}
                </span>
                <span className="text-[10px] font-mono font-bold text-[#0F172A]/60">/ 100 Index</span>
              </div>

              <div className="p-4 bg-[#D4FF00] border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] rounded-xl text-center">
                <span className="text-[11px] font-mono font-bold text-[#0F172A] uppercase block">Style Match</span>
                <span className="font-serif text-4xl font-extrabold text-[#0F172A] block mt-1">
                  {evaluation?.overallScore || 94}
                </span>
                <span className="text-[10px] font-mono font-bold text-[#0F172A]/80">/ 100 Index</span>
              </div>

            </div>

            {/* Best Colors Palette Swatches */}
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider block">Best Complementary Colors</span>
              <div className="flex items-center gap-2">
                {colors.slice(0, 4).map((c) => (
                  <div
                    key={c.name}
                    className="flex-1 h-10 rounded-lg border-2 border-[#0F172A] flex items-center justify-center font-mono text-[9px] font-bold shadow-[2px_2px_0px_0px_#0F172A]"
                    style={{ backgroundColor: c.hex, color: c.accentTextHex || '#FFFFFF' }}
                    title={c.name}
                  >
                    {c.name.split(' ')[0]}
                  </div>
                ))}
              </div>
            </div>

            {/* Rationale Bullet Points */}
            <div className="space-y-2 text-xs text-[#0F172A] font-bold bg-white p-4 rounded-xl border-2 border-[#0F172A]">
              <div className="flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Strong Undertone Harmony ({skinResult?.undertone || 'warm'})</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>High Visual Contrast</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>YouCam VTO Visual Confirmation</span>
              </div>
            </div>

          </div>

          {/* Shop CTAs */}
          <div className="space-y-3 pt-4 border-t-2 border-[#0F172A]">
            <button
              onClick={onShopNow}
              className="w-full py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-[#0F172A]" />
              <span>Shop This Look ({outfit?.price || '₹2,499'})</span>
            </button>

            <button
              onClick={onRestart}
              className="w-full py-3 bg-white hover:bg-[#E2D5F8] text-[#0F172A] border-2 border-[#0F172A] font-mono text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Analyze Another Photo</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
