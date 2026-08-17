'use client';

import React, { useState } from 'react';
import { OutfitItem } from '@/lib/recommendation/types';
import { X, ShoppingBag, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProductModalProps {
  outfit: OutfitItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ outfit, isOpen, onClose }: ProductModalProps) {
  const [purchased, setPurchased] = useState(false);

  if (!isOpen || !outfit) return null;

  const handleSimulatedBuy = () => {
    setPurchased(true);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      
      <div className="relative w-full max-w-2xl bg-white border-3 border-[#0F172A] shadow-[8px_8px_0px_0px_#0F172A] rounded-2xl overflow-hidden text-[#0F172A]">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] flex items-center justify-center text-[#0F172A] hover:bg-[#D4FF00] transition"
        >
          <X className="w-5 h-5 font-bold" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left: Product Image */}
          <div className="relative aspect-[3/4] md:aspect-auto bg-[#0F172A] border-b-2 md:border-b-0 md:border-r-2 border-[#0F172A]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={outfit.imageUrl}
              alt={outfit.primaryGarment}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 bg-[#D4FF00] text-[#0F172A] border-2 border-[#0F172A] font-mono font-bold text-xs px-2.5 py-0.5 shadow-[2px_2px_0px_0px_#0F172A]">
              {outfit.compatibility}% MirrorFit Match
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="p-8 flex flex-col justify-between space-y-6 bg-[#FFF9F0]">
            
            <div className="space-y-4">
              <div>
                <span className="inline-block px-3 py-1 bg-[#E2D5F8] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider mb-2">
                  Recommended Outfit
                </span>
                <h3 className="font-serif text-3xl font-extrabold text-[#0F172A]">{outfit.primaryGarment}</h3>
                <span className="font-serif text-2xl text-[#0F172A] font-bold block mt-1">{outfit.price}</span>
              </div>

              <div className="p-3 bg-white border-2 border-[#0F172A] rounded-lg space-y-1 shadow-[2px_2px_0px_0px_#0F172A]">
                <span className="text-[11px] font-mono font-bold text-emerald-700 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> High Color Harmony
                </span>
                <p className="text-xs text-[#0F172A]/80">
                  Matches your skin tone uniformity ({outfit.primaryColor}) with balanced visual contrast.
                </p>
              </div>

              <div className="text-xs text-[#0F172A] space-y-1.5 font-normal">
                <p><strong>Fabric:</strong> 100% Organic Heavyweight Cotton</p>
                <p><strong>Fit:</strong> Tailored Natural Fit</p>
                <p><strong>Care:</strong> Machine Wash Cold / Hang Dry</p>
              </div>
            </div>

            {/* Simulated Checkout Action */}
            <div className="space-y-3 pt-4 border-t-2 border-[#0F172A]">
              {!purchased ? (
                <button
                  onClick={handleSimulatedBuy}
                  className="w-full py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#0F172A]" />
                  <span>Buy / Shop Now ({outfit.price})</span>
                </button>
              ) : (
                <div className="p-4 bg-emerald-100 border-2 border-[#0F172A] text-center space-y-1 rounded-xl shadow-[3px_3px_0px_0px_#0F172A]">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 mx-auto" />
                  <span className="font-serif text-lg font-bold text-[#0F172A] block">Order Placed Successfully!</span>
                  <span className="text-xs text-[#0F172A]/80 font-mono font-bold block">Simulated Hackathon Checkout</span>
                </div>
              )}

              <p className="text-[10px] text-[#0F172A]/70 text-center font-mono font-bold">
                Free standard shipping & 30-day effortless returns.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
