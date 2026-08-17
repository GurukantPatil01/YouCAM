'use client';

import React, { useState } from 'react';
import { BodyMeasurements, BodySilhouette } from '@/lib/recommendation/measurements';
import { Ruler, Sparkles, UserCheck } from 'lucide-react';

interface BodyMeasurementInputProps {
  initialMeasurements?: BodyMeasurements;
  onSaveMeasurements: (measurements: BodyMeasurements) => void;
}

const BODY_TYPES: BodySilhouette[] = ['Athletic', 'Lean', 'Regular', 'Hourglass', 'Broad'];

export function BodyMeasurementInput({
  initialMeasurements,
  onSaveMeasurements,
}: BodyMeasurementInputProps) {
  const [heightCm, setHeightCm] = useState<number>(initialMeasurements?.heightCm || 178);
  const [chestInches, setChestInches] = useState<number>(initialMeasurements?.chestInches || 40);
  const [waistInches, setWaistInches] = useState<number>(initialMeasurements?.waistInches || 32);
  const [shoulderInches, setShoulderInches] = useState<number>(initialMeasurements?.shoulderInches || 18);
  const [bodyType, setBodyType] = useState<BodySilhouette>(initialMeasurements?.bodyType || 'Athletic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveMeasurements({
      heightCm,
      chestInches,
      waistInches,
      shoulderInches,
      bodyType,
    });
  };

  return (
    <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-6 sm:p-8 space-y-6 text-[#0F172A]">
      
      <div className="flex items-center justify-between border-b-2 border-[#0F172A] pb-4">
        <div className="flex items-center gap-2">
          <Ruler className="w-5 h-5 text-[#0F172A]" />
          <h3 className="font-serif text-2xl font-extrabold">Your Body Measurements</h3>
        </div>
        <span className="px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_0px_#0F172A]">
          Fit Intelligence
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Input Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Height */}
          <div className="p-4 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-xl space-y-2">
            <label className="text-xs font-mono font-bold uppercase block text-[#0F172A]">
              Height (cm)
            </label>
            <input
              type="number"
              min={120}
              max={220}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full bg-white border-2 border-[#0F172A] px-3 py-2 font-mono text-sm font-bold focus:outline-none focus:bg-[#E2D5F8]"
            />
          </div>

          {/* Chest / Bust */}
          <div className="p-4 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-xl space-y-2">
            <label className="text-xs font-mono font-bold uppercase block text-[#0F172A]">
              Chest / Bust (in)
            </label>
            <input
              type="number"
              min={26}
              max={60}
              value={chestInches}
              onChange={(e) => setChestInches(Number(e.target.value))}
              className="w-full bg-white border-2 border-[#0F172A] px-3 py-2 font-mono text-sm font-bold focus:outline-none focus:bg-[#E2D5F8]"
            />
          </div>

          {/* Waist */}
          <div className="p-4 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-xl space-y-2">
            <label className="text-xs font-mono font-bold uppercase block text-[#0F172A]">
              Waist Size (in)
            </label>
            <input
              type="number"
              min={22}
              max={56}
              value={waistInches}
              onChange={(e) => setWaistInches(Number(e.target.value))}
              className="w-full bg-white border-2 border-[#0F172A] px-3 py-2 font-mono text-sm font-bold focus:outline-none focus:bg-[#E2D5F8]"
            />
          </div>

          {/* Shoulder Width */}
          <div className="p-4 bg-[#FFF9F0] border-2 border-[#0F172A] rounded-xl space-y-2">
            <label className="text-xs font-mono font-bold uppercase block text-[#0F172A]">
              Shoulder Width (in)
            </label>
            <input
              type="number"
              min={12}
              max={30}
              value={shoulderInches}
              onChange={(e) => setShoulderInches(Number(e.target.value))}
              className="w-full bg-white border-2 border-[#0F172A] px-3 py-2 font-mono text-sm font-bold focus:outline-none focus:bg-[#E2D5F8]"
            />
          </div>

        </div>

        {/* Body Type Selection */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase block text-[#0F172A]/80">
            Body Silhouette Type:
          </label>
          <div className="flex flex-wrap gap-2">
            {BODY_TYPES.map((type) => (
              <button
                type="button"
                key={type}
                onClick={() => setBodyType(type)}
                className={`px-4 py-2 border-2 border-[#0F172A] font-mono text-xs font-bold transition ${
                  bodyType === type
                    ? 'bg-[#D4FF00] shadow-[3px_3px_0px_0px_#0F172A] text-[#0F172A]'
                    : 'bg-white hover:bg-[#E2D5F8] text-[#0F172A]/80'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-wider border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] transition-all flex items-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>Search Clothes For My Measurements</span>
          </button>
        </div>

      </form>

    </div>
  );
}
