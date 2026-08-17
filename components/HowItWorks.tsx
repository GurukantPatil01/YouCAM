'use client';

import React from 'react';

interface HowItWorksProps {
  onStart: () => void;
}

const STEPS = [
  {
    num: '01',
    title: 'UPLOAD YOUR PHOTO',
    desc: 'Take or choose a clear selfie to begin your personal analysis.',
    color: '#D4FF00',
  },
  {
    num: '02',
    title: 'UNDERSTAND YOUR STYLE',
    desc: 'YouCam Skin AI measures undertones, clarity, and complexion characteristics.',
    color: '#E2D5F8',
  },
  {
    num: '03',
    title: 'DISCOVER YOUR LOOK',
    desc: 'Get curated color palettes and outfit recommendations tailored to you.',
    color: '#FFB800',
  },
  {
    num: '04',
    title: 'TRY IT ON',
    desc: 'See yourself wearing the recommended look via YouCam Apparel VTO.',
    color: '#D4FF00',
  },
  {
    num: '05',
    title: 'BUY WITH CONFIDENCE',
    desc: 'Decide with total clarity using your MirrorFit Style Score breakdown.',
    color: '#E2D5F8',
  },
];

export function HowItWorks({ onStart }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="w-full bg-[#FFF9F0] py-24 text-[#0F172A] border-b-3 border-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        
        {/* Section Headline */}
        <div className="max-w-3xl">
          <span className="inline-block px-3 py-1 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider mb-3">
            The MirrorFit Journey
          </span>
          <h2 className="font-serif text-5xl sm:text-7xl font-extrabold tracking-tight uppercase leading-[0.9]">
            FROM <br />
            GUESSWORK <br />
            TO <br />
            <span className="inline-block px-3 py-0.5 bg-[#D4FF00] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A]">
              CONFIDENCE.
            </span>
          </h2>
        </div>

        {/* 5 Steps Neo-Brutalist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:translate-y-[-2px] transition-all"
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-xl font-extrabold px-3 py-1 border-2 border-[#0F172A] rounded-lg shadow-[2px_2px_0px_0px_#0F172A]"
                  style={{ backgroundColor: step.color }}
                >
                  {step.num}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-sans text-xs font-extrabold uppercase tracking-wider text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#0F172A]/80 font-normal leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center sm:text-left">
          <button
            onClick={onStart}
            className="px-8 py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all inline-flex items-center gap-3 group"
          >
            <span>Start Your Journey</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

      </div>
    </section>
  );
}
