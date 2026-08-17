'use client';

import React from 'react';
import { ArrowRight, Sparkles, Scan, Palette, Shirt, CheckCircle2, ChevronDown } from 'lucide-react';

interface LandingHeroProps {
  onStart: () => void;
  onScrollToWorkflow: () => void;
}

export function LandingHero({ onStart, onScrollToWorkflow }: LandingHeroProps) {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-100">
      
      {/* Editorial Glowing Backdrop */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-amber-500/10 via-amber-900/5 to-transparent blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
        
        {/* Top Tagline Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-amber-500/30 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs uppercase font-mono tracking-widest text-amber-300 font-medium">
              Powered by YouCam Skin AI & Apparel VTO
            </span>
          </div>
        </div>

        {/* Hero Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.08] font-normal">
            Know your look.{' '}
            <span className="italic font-light bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent block sm:inline">
              Find your fit.
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-slate-300/90 font-light max-w-2xl mx-auto leading-relaxed">
            MirrorFit analyzes your skin and appearance, recommends clothing that complements you, and lets you see the result before you buy.
          </p>

          {/* Action CTAs */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-semibold text-sm uppercase tracking-widest shadow-xl shadow-amber-500/25 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 group"
            >
              <span>Analyze My Look</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onScrollToWorkflow}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-medium text-sm transition flex items-center justify-center gap-2"
            >
              <span>See How It Works</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Hero Interactive Visual Teaser */}
        <div className="mt-16 max-w-5xl mx-auto relative rounded-3xl p-1 bg-gradient-to-b from-amber-500/30 via-slate-800 to-slate-900 shadow-2xl shadow-slate-950">
          <div className="bg-slate-950/90 backdrop-blur-xl rounded-[22px] p-6 sm:p-10 border border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            {/* Visual Teaser Step 1 */}
            <div className="space-y-4 text-center md:text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto md:mx-0">
                <Scan className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-400 font-mono">01 Skin AI Diagnostic</span>
                <h3 className="font-serif text-xl text-slate-100 mt-1">Appearance Profile</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  YouCam AI measures texture, tone, and clarity score (e.g. 86/100).
                </p>
              </div>
            </div>

            {/* Visual Teaser Step 2 */}
            <div className="space-y-4 text-center md:text-left border-y md:border-y-0 md:border-x border-slate-800 py-6 md:py-0 md:px-8">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto md:mx-0">
                <Palette className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-400 font-mono">02 Style Intelligence</span>
                <h3 className="font-serif text-xl text-slate-100 mt-1">Color Palette</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Recommends Olive, Rust, Camel & Navy tuned to your tone profile.
                </p>
              </div>
            </div>

            {/* Visual Teaser Step 3 */}
            <div className="space-y-4 text-center md:text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto md:mx-0">
                <Shirt className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-400 font-mono">03 Apparel VTO</span>
                <h3 className="font-serif text-xl text-slate-100 mt-1">Virtual Try-On</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  See yourself wearing the recommended look before buying.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* 4-Step Workflow Section */}
        <div id="workflow-section" className="mt-28 pt-12 border-t border-slate-900">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono tracking-widest text-amber-400">The Continuous AI Journey</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-slate-100 mt-2 font-normal">
              How MirrorFit Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 01 Analyze */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/40 transition group">
              <span className="text-4xl font-serif text-amber-400/50 group-hover:text-amber-400 transition">01</span>
              <h3 className="font-serif text-2xl text-slate-100 mt-4">Analyze</h3>
              <p className="text-sm text-slate-400 mt-2 font-light leading-relaxed">
                Understand your skin and visual appearance using YouCam Skin AI.
              </p>
            </div>

            {/* 02 Discover */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/40 transition group">
              <span className="text-4xl font-serif text-amber-400/50 group-hover:text-amber-400 transition">02</span>
              <h3 className="font-serif text-2xl text-slate-100 mt-4">Discover</h3>
              <p className="text-sm text-slate-400 mt-2 font-light leading-relaxed">
                Find colors and clothing that complement your undertones.
              </p>
            </div>

            {/* 03 Try */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/40 transition group">
              <span className="text-4xl font-serif text-amber-400/50 group-hover:text-amber-400 transition">03</span>
              <h3 className="font-serif text-2xl text-slate-100 mt-4">Try</h3>
              <p className="text-sm text-slate-400 mt-2 font-light leading-relaxed">
                See the recommended outfit on yourself via YouCam Apparel VTO.
              </p>
            </div>

            {/* 04 Decide */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/40 transition group">
              <span className="text-4xl font-serif text-amber-400/50 group-hover:text-amber-400 transition">04</span>
              <h3 className="font-serif text-2xl text-slate-100 mt-4">Decide</h3>
              <p className="text-sm text-slate-400 mt-2 font-light leading-relaxed">
                Evaluate match score and rationale, then shop with total confidence.
              </p>
            </div>

          </div>

          <div className="mt-16 text-center">
            <button
              onClick={onStart}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-semibold text-xs uppercase tracking-widest shadow-lg shadow-amber-500/20 hover:scale-105 transition"
            >
              Start AI Consultation →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
