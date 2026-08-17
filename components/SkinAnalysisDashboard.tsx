'use client';

import React from 'react';
import { YouCamSkinAnalysisResult } from '@/lib/youcam/types';
import { Sparkles, CheckCircle2, ShieldCheck, Zap, Info, ArrowRight } from 'lucide-react';

interface SkinAnalysisDashboardProps {
  isAnalyzing: boolean;
  userImage: string | null;
  result: YouCamSkinAnalysisResult | null;
  onProceedToColors: () => void;
}

export function SkinAnalysisDashboard({
  isAnalyzing,
  userImage,
  result,
  onProceedToColors,
}: SkinAnalysisDashboardProps) {

  if (isAnalyzing || !result) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-[#0F172A] space-y-8">
        
        {/* Scanning Animated Frame */}
        <div className="relative w-48 h-48 mx-auto rounded-2xl bg-[#D4FF00] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] p-2 flex items-center justify-center overflow-hidden">
          {userImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={userImage} alt="User scanning" className="w-full h-full rounded-xl object-cover" />
          ) : (
            <Sparkles className="w-12 h-12 text-[#0F172A] animate-bounce" />
          )}
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
            YouCam Skin AI Intelligence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold">Analyzing your look...</h2>
        </div>

        {/* Animated Check Steps */}
        <div className="max-w-md mx-auto bg-white border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl p-6 space-y-3 text-left text-xs font-mono font-bold">
          <div className="flex items-center gap-3 text-[#0F172A]">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>Reading your image</span>
          </div>
          <div className="flex items-center gap-3 text-[#0F172A]">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>Analyzing skin characteristics</span>
          </div>
          <div className="flex items-center gap-3 text-[#0F172A]">
            <Sparkles className="w-4 h-4 shrink-0 text-amber-500 animate-pulse" />
            <span>Building your appearance profile</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span className="w-4 h-4 rounded-full border border-slate-400 flex items-center justify-center text-[10px]">○</span>
            <span>Finding your best colors</span>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-[#0F172A] space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
          Step 02 / 04
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl font-extrabold">
          Your Skin Profile
        </h2>
        <p className="text-xs font-mono font-bold text-[#0F172A]/70">
          Powered by YouCam Skin AI Diagnostic Engine
        </p>
      </div>

      {/* Hero Score + Image split */}
      <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* User Photo Thumbnail */}
        <div className="md:col-span-4 flex justify-center">
          <div className="relative w-48 h-64 rounded-xl overflow-hidden border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] bg-[#0F172A]">
            {userImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={userImage} alt="Analyzed selfie" className="w-full h-full object-cover" />
            )}
            <div className="absolute bottom-2 left-2 bg-[#D4FF00] text-[#0F172A] font-mono text-[10px] font-bold px-2 py-0.5 border border-[#0F172A]">
              ✓ Skin AI Verified
            </div>
          </div>
        </div>

        {/* Overall Score */}
        <div className="md:col-span-8 space-y-6 text-center md:text-left">
          
          <div>
            <span className="text-xs uppercase font-mono font-bold text-[#0F172A]/70">Overall Skin Index</span>
            <div className="flex items-baseline justify-center md:justify-start gap-2 mt-1">
              <span className="font-serif text-7xl sm:text-8xl font-extrabold text-[#0F172A]">
                {result.overallScore}
              </span>
              <span className="text-2xl text-[#0F172A]/60 font-serif">/ 100</span>
            </div>
            <div className="inline-block px-4 py-1.5 bg-[#E2D5F8] border-2 border-[#0F172A] text-[#0F172A] font-mono font-bold text-xs mt-2">
              {result.label}
            </div>
          </div>

          <p className="text-sm text-[#0F172A] font-normal leading-relaxed max-w-xl">
            {result.summaryStatement}
          </p>

          <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#0F172A] bg-[#FFF9F0] p-3 rounded-lg border-2 border-[#0F172A]">
            <Info className="w-4 h-4 text-[#0F172A] shrink-0" />
            <span>Visual appearance analysis for styling purposes only. Non-diagnostic.</span>
          </div>

        </div>

      </div>

      {/* Individual Metric Cards */}
      <div className="space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[#0F172A]">Skin Characteristics</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {result.metrics.map((metric) => (
            <div
              key={metric.id}
              className="p-6 bg-white border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A]">{metric.name}</span>
                <span className="font-mono text-xs font-extrabold px-2 py-0.5 bg-[#D4FF00] border border-[#0F172A]">
                  {metric.score} / 100
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-3 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0F172A] rounded-full transition-all duration-1000"
                  style={{ width: `${metric.score}%` }}
                />
              </div>

              <p className="text-xs text-[#0F172A]/80 font-normal leading-normal">
                {metric.description}
              </p>

              {metric.recommendation && (
                <p className="text-[11px] font-mono font-bold text-[#0F172A] pt-1">
                  💡 {metric.recommendation}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Appearance Profile Derived Layer */}
      <div className="bg-[#FFF9F0] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] p-8 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-mono font-bold text-[#0F172A]/70">MirrorFit Intelligence Layer</span>
            <h3 className="font-serif text-3xl font-extrabold text-[#0F172A] mt-1">Your Appearance Profile</h3>
          </div>

          {/* Profile Tags */}
          <div className="flex items-center gap-2">
            {result.appearanceTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#D4FF00] text-[#0F172A] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#0F172A]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <p className="text-sm text-[#0F172A] font-normal leading-relaxed">
          Based on YouCam AI tone uniformity ({result.toneUniformity}/100) and visual clarity ({result.clarityRating}/100), your visual profile works particularly well with warm, earthy tones and deep structural neutrals.
        </p>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onProceedToColors}
            className="px-8 py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center gap-2"
          >
            <span>Discover Complementary Colors</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
