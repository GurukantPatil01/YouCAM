'use client';

import React from 'react';

export function Philosophy() {
  return (
    <section id="philosophy" className="w-full bg-[#FFF9F0] py-24 relative overflow-hidden text-[#0F172A] border-b-3 border-[#0F172A]">
      
      {/* Neo-Brutalist Cut-out Accessory Badges */}
      <div className="absolute top-12 left-6 sm:left-24 w-28 sm:w-36 aspect-square bg-white border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl p-1 pointer-events-none rotate-[-8deg]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=400&q=80"
          alt="Hat accessory"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      <div className="absolute top-20 right-6 sm:right-20 w-32 sm:w-40 aspect-square bg-[#D4FF00] border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl p-1 pointer-events-none rotate-[6deg]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80"
          alt="Shirt accessory"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      <div className="absolute bottom-10 left-1/3 w-32 sm:w-40 aspect-video bg-[#E2D5F8] border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl p-1 pointer-events-none rotate-[-5deg]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
          alt="Sneaker accessory"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      {/* Main Philosophy Container */}
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8 my-8">
        
        <h2 className="font-serif text-5xl sm:text-7xl font-extrabold tracking-tight uppercase leading-[0.92]">
          STYLE SHOULD <br />
          <span className="inline-block px-3 py-1 bg-[#E2D5F8] border-2 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rotate-[1deg] text-[#0F172A]">
            FEEL LIKE YOU.
          </span>
        </h2>

        <div className="p-8 bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl max-w-3xl mx-auto space-y-4">
          <p className="text-lg sm:text-2xl font-medium leading-relaxed text-[#0F172A]">
            At <strong className="px-2 py-0.5 bg-[#D4FF00] border border-[#0F172A]">MirrorFit</strong>, we believe style isn't about following trends or fitting into a template. It's about understanding what complements you and giving you the confidence to make it your own.
          </p>

          <p className="text-base sm:text-lg text-[#0F172A]/80 font-normal">
            We combine skin intelligence, personalized styling, and virtual try-on to help you discover your look before you buy it.
          </p>

          <div className="pt-2">
            <span className="font-mono text-sm font-bold uppercase tracking-wider px-4 py-1.5 bg-[#FFB800] border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] inline-block">
              your skin. your style. your choice.
            </span>
          </div>
        </div>

      </div>

    </section>
  );
}
