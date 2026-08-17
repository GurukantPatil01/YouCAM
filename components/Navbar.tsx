'use client';

import React from 'react';

interface NavbarProps {
  onStartConsultation: () => void;
}

export function Navbar({ onStartConsultation }: NavbarProps) {
  return (
    <header className="w-full bg-[#FFF9F0] border-b-3 border-[#0F172A] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between font-sans">
        
        {/* Left Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
          <a href="#philosophy" className="px-3 py-1.5 rounded-lg border-2 border-transparent hover:border-[#0F172A] hover:bg-[#E2D5F8] transition">Services</a>
          <a href="#how-it-works" className="px-3 py-1.5 rounded-lg border-2 border-transparent hover:border-[#0F172A] hover:bg-[#E2D5F8] transition">My Style</a>
          <a href="#technology" className="px-3 py-1.5 rounded-lg border-2 border-transparent hover:border-[#0F172A] hover:bg-[#E2D5F8] transition">About</a>
        </nav>

        {/* Center Brand Masthead Badge */}
        <div className="text-center">
          <a href="#" className="inline-block px-4 py-1 bg-[#D4FF00] border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] font-serif text-2xl sm:text-3xl font-extrabold tracking-widest text-[#0F172A]">
            MIRRORFIT
          </a>
        </div>

        {/* Right Tactile CTA Button */}
        <div>
          <button
            onClick={onStartConsultation}
            className="px-5 py-2.5 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-wider border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center gap-2"
          >
            <span>Discover Your Style</span>
            <span>→</span>
          </button>
        </div>

      </div>
    </header>
  );
}
