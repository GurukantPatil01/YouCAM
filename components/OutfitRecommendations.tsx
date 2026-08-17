'use client';

import React, { useState } from 'react';
import { OutfitItem, UserPreferences, BodyMeasurements, OccasionType, StylePreferenceType, FitPreferenceType } from '@/lib/recommendation/types';
import { BodyMeasurementInput } from './BodyMeasurementInput';
import { ShoppingBag, ExternalLink, ArrowRight, SlidersHorizontal, CheckCircle2, Wand2 } from 'lucide-react';

interface OutfitRecommendationsProps {
  outfits: OutfitItem[];
  userPreferences: UserPreferences;
  onPreferenceChange: (newPrefs: UserPreferences) => void;
  onSelectOutfit: (outfit: OutfitItem) => void;
  onUploadCustomGarment: (garmentImage: string, name: string) => void;
}

const OCCASIONS: OccasionType[] = ['Everyday', 'College', 'Date', 'Office', 'Party', 'Wedding', 'Travel'];
const STYLES: StylePreferenceType[] = ['Minimal', 'Classic', 'Streetwear', 'Smart Casual', 'Bold', 'Traditional'];

export function OutfitRecommendations({
  outfits,
  userPreferences,
  onPreferenceChange,
  onSelectOutfit,
  onUploadCustomGarment,
}: OutfitRecommendationsProps) {
  const [showMeasurementForm, setShowMeasurementForm] = useState<boolean>(true);

  const handleSaveMeasurements = (measurements: BodyMeasurements) => {
    onPreferenceChange({
      ...userPreferences,
      measurements,
    });
    setShowMeasurementForm(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-[#0F172A] space-y-10">
      
      {/* Heading */}
      <div className="text-center space-y-3">
        <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#0F172A]">
          Step 04 / 04 — Fit & Purchase Engine
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl font-extrabold">
          Clothes Matched to Your Measurements
        </h2>
        <p className="text-[#0F172A]/80 font-medium max-w-xl mx-auto text-sm sm:text-base">
          Targeted clothing recommendations calculated from your physical dimensions and YouCam Skin AI profile.
        </p>
      </div>

      {/* Body Measurement Form Toggle/Input */}
      <BodyMeasurementInput
        initialMeasurements={userPreferences.measurements}
        onSaveMeasurements={handleSaveMeasurements}
      />

      {/* Occasion & Style Preferences Bar */}
      <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase font-extrabold text-[#0F172A]">
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filter By Occasion & Style</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {OCCASIONS.map((occ) => (
            <button
              key={occ}
              onClick={() => onPreferenceChange({ ...userPreferences, occasion: occ })}
              className={`px-3.5 py-1.5 rounded-lg border-2 border-[#0F172A] text-xs font-bold transition ${
                userPreferences.occasion === occ
                  ? 'bg-[#D4FF00] text-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A]'
                  : 'bg-[#FFF9F0] text-[#0F172A]/80 hover:bg-[#E2D5F8]'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>

      {/* Outfit & Purchase Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {outfits.map((outfit) => (
          <div
            key={outfit.id}
            className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl overflow-hidden flex flex-col justify-between group hover:translate-y-[-2px] transition-transform"
          >
            {/* Garment Header Image */}
            <div className="relative aspect-[4/3] bg-[#0F172A] overflow-hidden border-b-2 border-[#0F172A]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={outfit.imageUrl}
                alt={outfit.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              <div className="absolute top-3 left-3 bg-[#FFF9F0] border-2 border-[#0F172A] px-2.5 py-0.5 font-mono font-bold text-xs">
                {outfit.brand}
              </div>

              <div className="absolute top-3 right-3 bg-[#D4FF00] text-[#0F172A] border-2 border-[#0F172A] font-mono font-extrabold text-xs px-2.5 py-0.5 shadow-[2px_2px_0px_0px_#0F172A]">
                Size: {outfit.recommendedSize}
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-serif text-2xl font-bold">{outfit.primaryGarment}</h3>
                  <span className="font-mono text-lg font-extrabold text-[#0F172A]">{outfit.price}</span>
                </div>
                
                {/* Fit Guidance */}
                <div className="p-3 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-lg text-xs font-mono font-bold space-y-1">
                  <div className="text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Recommended Size: {outfit.recommendedSize}
                  </div>
                  <p className="text-[#0F172A]/80 font-normal text-[11px]">
                    {outfit.bodyFitRationale}
                  </p>
                </div>

                <p className="text-xs text-[#0F172A] italic font-normal bg-white p-3 rounded-lg border border-[#0F172A]">
                  "{outfit.whyItWorks}"
                </p>
              </div>

              {/* Action Buttons: Try On + Direct Purchase Link */}
              <div className="space-y-2 pt-4 border-t-2 border-[#0F172A]">
                
                <button
                  onClick={() => onSelectOutfit(outfit)}
                  className="w-full py-3.5 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.15em] border-3 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] transition-all flex items-center justify-center gap-2"
                >
                  <Wand2 className="w-4 h-4 text-[#0F172A]" />
                  <span>Try On via YouCam VTO</span>
                </button>

                <a
                  href={outfit.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-white text-[#0F172A] font-bold text-xs uppercase tracking-[0.15em] border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] hover:bg-[#E2D5F8] transition-all flex items-center justify-center gap-2 text-center"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Buy on Merchant Store</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
