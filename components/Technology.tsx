'use client';

import React from 'react';

export function Technology() {
  return (
    <section id="technology" className="w-full bg-[#FFF9F0] py-24 text-[#0F172A] border-b-3 border-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        
        {/* Headline */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
            YouCam Core Intelligence
          </span>
          <h2 className="font-serif text-5xl sm:text-7xl font-extrabold tracking-tight uppercase leading-[0.9]">
            YOUR LOOK. <br />
            <span className="inline-block px-3 py-0.5 bg-[#E2D5F8] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A]">
              UNDERSTOOD.
            </span>
          </h2>
        </div>

        {/* 2 API Column Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* YouCam Skin AI */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
                01 Skin Diagnostic AI
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold">YouCam Skin AI</h3>
              <p className="text-sm text-[#0F172A]/90 font-normal leading-relaxed">
                MirrorFit uses YouCam Skin AI to measure tone uniformity, surface texture, and complexion clarity. These quantitative insights build your personal appearance profile.
              </p>
            </div>
            <div className="pt-4 border-t-2 border-[#0F172A] text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider">
              ✓ 15+ Skin Characteristics Analyzed
            </div>
          </div>

          {/* YouCam Apparel VTO */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
                02 Virtual Try-On
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold">YouCam Apparel VTO</h3>
              <p className="text-sm text-[#0F172A]/90 font-normal leading-relaxed">
                MirrorFit uses YouCam Apparel Virtual Try-On to render recommended clothing directly onto your selfie photo, letting you see the exact fit and drape before you buy.
              </p>
            </div>
            <div className="pt-4 border-t-2 border-[#0F172A] text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider">
              ✓ Hyper-Realistic Garment Mapping
            </div>
          </div>

        </div>

        {/* Visual Pipeline Bar */}
        <div className="p-6 bg-[#0F172A] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#D4FF00] rounded-2xl text-[#FFF9F0]">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#D4FF00] block mb-3 text-center">
            One Continuous Fashion Decision Experience
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider">
            <span className="px-2 py-1 bg-white text-[#0F172A] rounded">SELFIE</span>
            <span className="text-[#D4FF00]">→</span>
            <span className="px-2 py-1 bg-[#D4FF00] text-[#0F172A] rounded">SKIN AI</span>
            <span className="text-[#D4FF00]">→</span>
            <span className="px-2 py-1 bg-[#E2D5F8] text-[#0F172A] rounded">STYLE PROFILE</span>
            <span className="text-[#D4FF00]">→</span>
            <span className="px-2 py-1 bg-white text-[#0F172A] rounded">OUTFIT</span>
            <span className="text-[#D4FF00]">→</span>
            <span className="px-2 py-1 bg-[#D4FF00] text-[#0F172A] rounded">APPAREL VTO</span>
            <span className="text-[#D4FF00]">→</span>
            <span className="px-2 py-1 bg-[#FFB800] text-[#0F172A] rounded">YOUR LOOK</span>
          </div>
        </div>

      </div>
    </section>
  );
}
