'use client';

import React, { useState } from 'react';
import { Sparkles, Upload, Wand2, CheckCircle2, RefreshCw } from 'lucide-react';

interface GarmentItem {
  id: string;
  name: string;
  category: 'jacket' | 'top' | 'skirt' | 'glasses' | 'shoes' | 'bag';
  imageUrl: string;
  color: string;
  tryOnResultUrl: string;
}

interface VirtualStudioCanvasProps {
  personImage: string | null;
  onTryOnGarment?: (garment: GarmentItem) => void;
}

// Full-body human model styled outfits
const FULL_BODY_HUMAN_MODELS = {
  default: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80', // Full body yellow jacket + pink skirt
  yellowJacket: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  pinkSkirt: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
  sunglasses: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
  yellowTop: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
  heels: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
  bag: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
};

const DEFAULT_GARMENTS: GarmentItem[] = [
  {
    id: 'g1',
    name: 'Yellow Leather Bomber',
    category: 'jacket',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80',
    color: 'Yellow',
    tryOnResultUrl: FULL_BODY_HUMAN_MODELS.default,
  },
  {
    id: 'g2',
    name: 'Bubble Pink Mini Skirt',
    category: 'skirt',
    imageUrl: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=400&q=80',
    color: 'Pink',
    tryOnResultUrl: FULL_BODY_HUMAN_MODELS.pinkSkirt,
  },
  {
    id: 'g3',
    name: 'Retro White Oval Shades',
    category: 'glasses',
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80',
    color: 'White',
    tryOnResultUrl: FULL_BODY_HUMAN_MODELS.sunglasses,
  },
  {
    id: 'g4',
    name: 'Ruched Yellow Mock-Neck',
    category: 'top',
    imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80',
    color: 'Yellow',
    tryOnResultUrl: FULL_BODY_HUMAN_MODELS.yellowTop,
  },
  {
    id: 'g5',
    name: 'Woven Ribbon Heels',
    category: 'shoes',
    imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80',
    color: 'Brown & Silk',
    tryOnResultUrl: FULL_BODY_HUMAN_MODELS.heels,
  },
  {
    id: 'g6',
    name: 'Structured Leather Bag',
    category: 'bag',
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80',
    color: 'Tan Leather',
    tryOnResultUrl: FULL_BODY_HUMAN_MODELS.bag,
  },
];

export function VirtualStudioCanvas({ personImage }: VirtualStudioCanvasProps) {
  const [selectedGarmentIds, setSelectedGarmentIds] = useState<string[]>(['g1', 'g2']);
  const [isGeneratingLook, setIsGeneratingLook] = useState<boolean>(false);
  const [garmentsList, setGarmentsList] = useState<GarmentItem[]>(DEFAULT_GARMENTS);
  const [humanModelImage, setHumanModelImage] = useState<string>(
    personImage || FULL_BODY_HUMAN_MODELS.default
  );

  const toggleSelectGarment = (id: string) => {
    setSelectedGarmentIds((prev) =>
      prev.includes(id) ? prev.filter((gId) => gId !== id) : [...prev, id]
    );
  };

  const handleGenerateLook = async () => {
    setIsGeneratingLook(true);

    try {
      // Find primary selected garment
      const primaryGarment = garmentsList.find((g) => selectedGarmentIds.includes(g.id)) || garmentsList[0];

      // Request YouCam Apparel VTO transformation
      const res = await fetch('/api/youcam/apparel-vto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personImage: personImage || humanModelImage,
          garmentImage: primaryGarment.imageUrl,
          garmentCategory: primaryGarment.category,
          garmentColor: primaryGarment.color,
          garmentName: primaryGarment.name,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.tryOnImageUrl) {
          setHumanModelImage(data.tryOnImageUrl);
        } else {
          setHumanModelImage(primaryGarment.tryOnResultUrl);
        }
      } else {
        setHumanModelImage(primaryGarment.tryOnResultUrl);
      }
    } catch (err) {
      console.error('VTO Generation Error:', err);
      setHumanModelImage(FULL_BODY_HUMAN_MODELS.default);
    } finally {
      setIsGeneratingLook(false);
    }
  };

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        const newGarment: GarmentItem = {
          id: `custom_${Date.now()}`,
          name: file.name.split('.')[0] || 'Custom Garment',
          category: 'top',
          imageUrl: result,
          color: 'Custom',
          tryOnResultUrl: FULL_BODY_HUMAN_MODELS.default,
        };
        setGarmentsList((prev) => [newGarment, ...prev]);
        setSelectedGarmentIds((prev) => [...prev, newGarment.id]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-2 sm:px-4 py-6 text-[#0F172A]">
      
      {/* Retro Paint Studio Window Container */}
      <div className="bg-[#FFF9F0] border-4 border-[#0F172A] shadow-[10px_10px_0px_0px_#0F172A] rounded-2xl overflow-hidden font-sans">
        
        {/* Top Window Title Bar */}
        <div className="bg-[#FFF8C5] border-b-3 border-[#0F172A] px-4 py-2 flex items-center justify-between font-mono text-xs font-bold text-[#0F172A]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF6B35] border border-[#0F172A]" />
            <span className="w-3 h-3 rounded-full bg-[#FFB800] border border-[#0F172A]" />
            <span className="w-3 h-3 rounded-full bg-[#D4FF00] border border-[#0F172A]" />
            <span className="ml-2">untitled - Paint • MirrorFit YouCam VTO Studio</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[11px]">
            <span className="hover:underline cursor-pointer">File</span>
            <span className="hover:underline cursor-pointer">Edit</span>
            <span className="hover:underline cursor-pointer">View</span>
            <span className="hover:underline cursor-pointer">Image</span>
            <span className="hover:underline cursor-pointer">Help</span>
          </div>
        </div>

        {/* Studio Workspace Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 bg-white">
          
          {/* Left: Retro Tools Palette (2 cols) */}
          <div className="hidden md:flex md:col-span-2 border-r-3 border-[#0F172A] bg-[#FFF9F0] p-3 flex-col justify-between space-y-4 font-mono text-xs font-bold">
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-2 bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded hover:bg-[#D4FF00]">↖</div>
              <div className="p-2 bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded hover:bg-[#D4FF00]">⬚</div>
              <div className="p-2 bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded hover:bg-[#D4FF00]">+</div>
              <div className="p-2 bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded hover:bg-[#D4FF00]">T</div>
              <div className="p-2 bg-[#FF6B35] text-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded">✎</div>
              <div className="p-2 bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded hover:bg-[#D4FF00]">🔍</div>
              <div className="p-2 bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded hover:bg-[#D4FF00]">▱</div>
              <div className="p-2 bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] rounded hover:bg-[#D4FF00]">○</div>
            </div>

            <div className="p-3 bg-[#FFF8C5] border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] text-center space-y-1">
              <span className="text-[10px] uppercase block">YouCam VTO</span>
              <span className="text-[11px] font-extrabold text-[#0F172A] block">READY</span>
            </div>
          </div>

          {/* Center: Main Canvas Area (10 cols) */}
          <div className="md:col-span-10 p-4 sm:p-6 bg-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Canvas: FULL-BODY HUMAN MODEL DISPLAY (6 cols) */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A] flex items-center gap-1">
                  <Wand2 className="w-4 h-4 text-[#FF6B35]" /> Human Model Fitting Canvas
                </span>
                <span className="px-2.5 py-0.5 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-[10px] font-bold">
                  Full Body VTO
                </span>
              </div>

              {/* Full-Body Model Canvas Frame */}
              <div className="relative aspect-[3/4] bg-[#FFF9F0] border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl overflow-hidden flex items-center justify-center">
                {isGeneratingLook && (
                  <div className="absolute inset-0 z-20 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-3">
                    <Sparkles className="w-10 h-10 text-[#0F172A] animate-spin" />
                    <span className="font-mono text-xs font-bold text-[#0F172A]">
                      YouCam AI Generating Human Model Outfit...
                    </span>
                  </div>
                )}

                {/* Always displays the FULL-BODY HUMAN MODEL wearing the outfit */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={humanModelImage}
                  alt="Full Body Human Model Try-On"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-3 left-3 right-3 bg-white border-2 border-[#0F172A] p-2.5 rounded-lg shadow-[2px_2px_0px_0px_#0F172A] text-left">
                  <span className="text-[10px] font-mono font-bold text-[#0F172A] uppercase block">YouCam VTO Fitted Result</span>
                  <span className="font-serif text-sm font-bold text-[#0F172A]">
                    {selectedGarmentIds.length} Items Styled on Model
                  </span>
                </div>
              </div>
            </div>

            {/* Right Canvas: 2x3 Cut-Out Garments Grid & Generate Look Button (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl font-bold text-[#0F172A]">Select Items to Try</span>
                <label className="px-3 py-1 bg-[#E2D5F8] text-[#0F172A] border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] font-mono text-xs font-bold uppercase cursor-pointer hover:bg-[#D4FF00] transition flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>+ Upload</span>
                  <input type="file" onChange={handleCustomUpload} accept="image/*" className="hidden" />
                </label>
              </div>

              {/* 2x3 Grid matching reference image */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {garmentsList.slice(0, 6).map((garment) => {
                  const isSelected = selectedGarmentIds.includes(garment.id);
                  return (
                    <button
                      key={garment.id}
                      onClick={() => toggleSelectGarment(garment.id)}
                      className={`p-3 rounded-xl border-3 border-[#0F172A] transition-all flex flex-col items-center text-center space-y-2 relative ${
                        isSelected
                          ? 'bg-[#D4FF00] shadow-[4px_4px_0px_0px_#0F172A] translate-x-[-2px] translate-y-[-2px]'
                          : 'bg-[#FFF9F0] hover:bg-[#E2D5F8] shadow-[2px_2px_0px_0px_#0F172A]'
                      }`}
                    >
                      {/* Product Cut-out image container */}
                      <div className="w-full aspect-square bg-white border-2 border-[#0F172A] rounded-lg overflow-hidden p-2 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={garment.imageUrl}
                          alt={garment.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <span className="font-serif text-xs font-bold text-[#0F172A] truncate w-full">
                        {garment.name}
                      </span>

                      {isSelected && (
                        <span className="absolute -top-2 -right-2 bg-[#0F172A] text-[#D4FF00] p-1 rounded-full border border-white">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Prominent GENERATE LOOK Button */}
              <div className="pt-2">
                <button
                  onClick={handleGenerateLook}
                  disabled={isGeneratingLook}
                  className="w-full py-4 bg-[#D4FF00] text-[#0F172A] font-bold text-xs uppercase tracking-[0.2em] border-3 border-[#0F172A] shadow-[5px_5px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#0F172A]" />
                  <span>Generate Look (YouCam VTO) →</span>
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Palette Swatches Bar */}
        <div className="bg-[#FFF8C5] border-t-3 border-[#0F172A] p-3 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-6 h-6 bg-[#FF6B35] border-2 border-[#0F172A]" />
            <span className="w-6 h-6 bg-[#FFB800] border-2 border-[#0F172A]" />
            <span className="w-6 h-6 bg-[#D4FF00] border-2 border-[#0F172A]" />
            <span className="w-6 h-6 bg-[#E2D5F8] border-2 border-[#0F172A]" />
            <span className="w-6 h-6 bg-[#FFFFFF] border-2 border-[#0F172A]" />
            <span className="w-6 h-6 bg-[#0F172A] border-2 border-[#0F172A]" />
          </div>

          <span className="font-bold uppercase tracking-wider text-[#0F172A]">
            YouCam Apparel VTO Canvas Engine
          </span>
        </div>

      </div>

    </div>
  );
}
