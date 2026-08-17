'use client';

import React from 'react';

interface ProblemGridProps {
  onStart: () => void;
}

export function ProblemGrid({ onStart }: ProblemGridProps) {
  return (
    <section className="w-full bg-[#FFF9F0] py-16 border-b-3 border-[#0F172A]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        
        {/* 4-column x 2-row Asymmetric Neo-Brutalist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Row 1 - Block 1: Lavender Text */}
          <div 
            onClick={onStart}
            className="bg-[#E3E1F5] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl p-8 aspect-square flex flex-col justify-between cursor-pointer group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] transition-all"
          >
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold leading-[1.05] text-[#0F172A]">
              I HAVE <br />
              <span className="px-2 py-0.5 bg-[#0F172A] text-[#F7F4EE]">NOTHING</span> TO <br />
              WEAR.
            </h3>
            <div className="flex justify-end">
              <span className="w-10 h-10 rounded-lg bg-[#0F172A] text-[#F7F4EE] flex items-center justify-center font-bold text-xl group-hover:bg-[#D4FF00] group-hover:text-[#0F172A] transition-colors">
                →
              </span>
            </div>
          </div>

          {/* Row 1 - Block 2: Fashion Photo 1 */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl aspect-square overflow-hidden relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
              alt="Fashion outfit street style"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Row 1 - Block 3: Muted Mustard/Gold Text */}
          <div 
            onClick={onStart}
            className="bg-[#968037] text-[#FFF9F0] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl p-8 aspect-square flex flex-col justify-between cursor-pointer group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] transition-all"
          >
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold leading-[1.05]">
              I DON'T <br />
              WANT TO <br />
              SPEND A <br />
              FORTUNE.
            </h3>
            <div className="flex justify-end">
              <span className="w-10 h-10 rounded-lg bg-[#FFF9F0] text-[#0F172A] flex items-center justify-center font-bold text-xl group-hover:bg-[#D4FF00] transition-colors">
                →
              </span>
            </div>
          </div>

          {/* Row 1 - Block 4: Fashion Photo 2 */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl aspect-square overflow-hidden relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80"
              alt="Fashion model green styling"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Row 2 - Block 5: Detailed Embroidery Photo */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl aspect-square overflow-hidden relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80"
              alt="Embroidered garment detail"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Row 2 - Block 6: Warm Rust/Brown Text */}
          <div 
            onClick={onStart}
            className="bg-[#77381D] text-[#FFF9F0] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl p-8 aspect-square flex flex-col justify-between cursor-pointer group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] transition-all"
          >
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold leading-[1.05]">
              HOW WILL I <br />
              <span className="px-2 py-0.5 bg-[#D4FF00] text-[#0F172A]">STYLE</span> THIS?
            </h3>
            <div className="flex justify-end">
              <span className="w-10 h-10 rounded-lg bg-[#FFF9F0] text-[#0F172A] flex items-center justify-center font-bold text-xl group-hover:bg-[#D4FF00] transition-colors">
                →
              </span>
            </div>
          </div>

          {/* Row 2 - Block 7: Flat Lay Clothing & Accessories Photo */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl aspect-square overflow-hidden relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80"
              alt="Flat lay accessories styling"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Row 2 - Block 8: Chartreuse / Lime Green Text */}
          <div 
            onClick={onStart}
            className="bg-[#C5C633] text-[#0F172A] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] rounded-2xl p-8 aspect-square flex flex-col justify-between cursor-pointer group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] transition-all"
          >
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold leading-[1.05]">
              UGH, <br />
              <span className="px-2 py-0.5 bg-[#0F172A] text-[#F7F4EE]">NOTHING</span> <br />
              FEELS RIGHT.
            </h3>
            <div className="flex justify-end">
              <span className="w-10 h-10 rounded-lg bg-[#0F172A] text-[#F7F4EE] flex items-center justify-center font-bold text-xl group-hover:bg-[#D4FF00] group-hover:text-[#0F172A] transition-colors">
                →
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
