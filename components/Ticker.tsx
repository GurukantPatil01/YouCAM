'use client';

import React from 'react';

export function Ticker() {
  const textItem = "DOES THIS SOUND FAMILIAR?  •  DOES THIS SOUND FAMILIAR?  •  DOES THIS SOUND FAMILIAR?  •  ";

  return (
    <div className="w-full bg-[#D4FF00] border-y-3 border-[#0F172A] py-3.5 overflow-hidden select-none">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        <span className="font-mono text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#0F172A]">
          {textItem.repeat(8)}
        </span>
        <span className="font-mono text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#0F172A]">
          {textItem.repeat(8)}
        </span>
      </div>
    </div>
  );
}
