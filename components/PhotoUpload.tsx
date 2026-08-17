'use client';

import React, { useState, useRef } from 'react';
import { Upload, Camera, CheckCircle2, Sparkles, Image as ImageIcon, ArrowRight } from 'lucide-react';

interface PhotoUploadProps {
  onImageSelected: (base64Image: string) => void;
}

const SAMPLE_MODELS = [
  {
    name: 'Sample Model 01 (Warm undertone)',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Sample Model 02 (Medium undertone)',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  },
];

export function PhotoUpload({ onImageSelected }: PhotoUploadProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setSelectedImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSampleSelect = async (url: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(blob);
    } catch {
      setSelectedImage(url);
    }
  };

  const handleProceed = () => {
    if (selectedImage) {
      onImageSelected(selectedImage);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-[#0F172A]">
      
      <div className="text-center space-y-3 mb-8">
        <span className="inline-block px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider">
          Step 01 / 04
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl font-extrabold">
          Let's get to know you.
        </h2>
        <p className="text-[#0F172A]/80 font-medium max-w-lg mx-auto text-sm sm:text-base">
          Upload a clear photo of yourself and we'll build your personalized appearance profile using YouCam Skin AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Upload Box (7 cols) */}
        <div className="md:col-span-7 space-y-6">
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
          />

          {!selectedImage ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-10 text-center hover:bg-[#FFF9F0] transition cursor-pointer flex flex-col items-center justify-center min-h-[360px]"
            >
              <div className="w-16 h-16 rounded-xl bg-[#D4FF00] border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-[#0F172A]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#0F172A]">Upload your photo</h3>
              <p className="text-xs font-mono font-bold text-[#0F172A]/70 mt-2 mb-6">JPG · PNG · WEBP</p>
              
              <button
                type="button"
                className="px-6 py-3 bg-[#E2D5F8] text-[#0F172A] border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] text-xs uppercase tracking-wider font-extrabold"
              >
                [ Choose Photo ]
              </button>
            </div>
          ) : (
            <div className="bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-3">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#0F172A] border-2 border-[#0F172A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedImage}
                  alt="Selected selfie preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-3 flex items-center justify-between">
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-xs font-mono font-bold text-[#0F172A] underline hover:text-[#FF6B35]"
                >
                  Change Photo
                </button>
                <span className="text-xs font-mono font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Photo Ready
                </span>
              </div>
            </div>
          )}

          {/* Quick Demo Sample Selector */}
          <div className="bg-white border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] rounded-xl p-4">
            <span className="text-xs text-[#0F172A] font-mono font-bold block mb-3">Or test instantly with a demo selfie:</span>
            <div className="flex items-center gap-3">
              {SAMPLE_MODELS.map((sample, idx) => (
                <button
                  key={sample.name}
                  onClick={() => handleSampleSelect(sample.url)}
                  className="flex-1 flex items-center gap-3 p-2 rounded-lg bg-[#FFF9F0] border-2 border-[#0F172A] shadow-[2px_2px_0px_0px_#0F172A] hover:bg-[#E2D5F8] transition text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sample.url} alt={sample.name} className="w-10 h-10 rounded object-cover border border-[#0F172A]" />
                  <span className="text-xs text-[#0F172A] font-bold">Model 0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Guidelines Box (5 cols) */}
        <div className="md:col-span-5 bg-white border-3 border-[#0F172A] shadow-[6px_6px_0px_0px_#0F172A] rounded-2xl p-6 sm:p-8 space-y-6">
          
          <div>
            <h4 className="font-serif text-2xl font-bold text-[#0F172A] mb-1">Photo Guidelines</h4>
            <p className="text-xs text-[#0F172A]/80 font-medium">
              For best accuracy with YouCam Skin AI and Apparel Virtual Try-On:
            </p>
          </div>

          <ul className="space-y-3.5 text-xs text-[#0F172A] font-medium">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
              <span><strong>Face clearly visible</strong> — Ensure full head and shoulders are in frame.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
              <span><strong>Good lighting</strong> — Natural ambient light yields highest clarity.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
              <span><strong>Front-facing photo</strong> — Look straight into the camera lens.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
              <span><strong>Avoid heavy filters</strong> — Unfiltered photos allow precise tone detection.</span>
            </li>
          </ul>

          <div className="pt-4 border-t-2 border-[#0F172A]">
            <button
              onClick={handleProceed}
              disabled={!selectedImage}
              className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                selectedImage
                  ? 'bg-[#D4FF00] text-[#0F172A] border-3 border-[#0F172A] shadow-[4px_4px_0px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0F172A]'
                  : 'bg-slate-200 text-slate-500 border-2 border-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Analyze My Look</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
