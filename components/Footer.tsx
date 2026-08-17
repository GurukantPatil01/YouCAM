'use client';

import React from 'react';

export function Footer() {
  return (
    <footer className="w-full bg-[#FFF9F0] text-[#0F172A] py-12 border-t-3 border-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-8 font-sans">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand Badge */}
          <div className="px-4 py-1.5 bg-[#D4FF00] border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] font-serif text-2xl font-extrabold tracking-widest">
            MIRRORFIT
          </div>

          {/* Center Tagline */}
          <div className="font-mono text-xs uppercase tracking-wider font-bold text-[#0F172A] text-center">
            Your skin. Your style. Your choice.
          </div>

          {/* Right Links */}
          <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
            <a href="#philosophy" className="hover:underline">Services</a>
            <a href="#how-it-works" className="hover:underline">My Style</a>
            <a href="#technology" className="hover:underline">About</a>
          </nav>

        </div>

        {/* Bottom Legal / Tech Credit */}
        <div className="pt-8 border-t-2 border-[#0F172A] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0F172A]/70">
          <div>© 2026 MIRRORFIT. ALL RIGHTS RESERVED.</div>
          <div>POWERED BY YOUCAM SKIN AI & APPAREL VTO API</div>
        </div>

      </div>
    </footer>
  );
}
