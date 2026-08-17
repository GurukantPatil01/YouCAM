'use client';

import React from 'react';

const MODELS = [
  {
    name: 'Look 01',
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    tagBg: '#D4FF00',
    rotate: 'rotate-[-1deg]',
  },
  {
    name: 'Look 02',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    tagBg: '#E2D5F8',
    rotate: 'rotate-[2deg]',
  },
  {
    name: 'Look 03',
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    tagBg: '#FFB800',
    rotate: 'rotate-[-2deg]',
  },
  {
    name: 'Look 04',
    src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    tagBg: '#D4FF00',
    rotate: 'rotate-[1deg]',
  },
  {
    name: 'Look 05',
    src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    tagBg: '#E2D5F8',
    rotate: 'rotate-[-1deg]',
  },
  {
    name: 'Look 06',
    src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    tagBg: '#FF6B35',
    rotate: 'rotate-[2deg]',
  },
  {
    name: 'Look 07',
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    tagBg: '#D4FF00',
    rotate: 'rotate-[-2deg]',
  },
  {
    name: 'Look 08',
    src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80',
    tagBg: '#E2D5F8',
    rotate: 'rotate-[1deg]',
  },
];

export function ModelLineup() {
  return (
    <section className="w-full bg-[#FFF9F0] py-12 border-b-3 border-[#0F172A]">
      <div className="max-w-[1400px] mx-auto px-4">
        
        {/* Horizontal Lineup Container */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-end">
          {MODELS.map((model, idx) => (
            <div
              key={idx}
              className={`bg-white border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl overflow-hidden group hover:translate-y-[-4px] hover:shadow-[6px_6px_0px_0px_#0F172A] transition-all ${model.rotate}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#0F172A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={model.src}
                  alt={model.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Sticker Badge */}
                <div
                  className="absolute bottom-2 left-2 px-2 py-0.5 border border-[#0F172A] font-mono text-[10px] font-bold text-[#0F172A] shadow-[1px_1px_0px_0px_#0F172A]"
                  style={{ backgroundColor: model.tagBg }}
                >
                  {model.name}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
