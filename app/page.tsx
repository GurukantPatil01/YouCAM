'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ModelLineup } from '@/components/ModelLineup';
import { Philosophy } from '@/components/Philosophy';
import { Ticker } from '@/components/Ticker';
import { ProblemGrid } from '@/components/ProblemGrid';
import { HowItWorks } from '@/components/HowItWorks';
import { Technology } from '@/components/Technology';
import { ProductPreview } from '@/components/ProductPreview';
import { ConfidenceScore } from '@/components/ConfidenceScore';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

// App Consultation components
import { PhotoUpload } from '@/components/PhotoUpload';
import { SkinAnalysisDashboard } from '@/components/SkinAnalysisDashboard';
import { ColorPaletteSection } from '@/components/ColorPaletteSection';
import { OutfitRecommendations } from '@/components/OutfitRecommendations';
import { VirtualTryOnSection } from '@/components/VirtualTryOnSection';
import { StyleEvaluation } from '@/components/StyleEvaluation';
import { AIStyleMirrorDashboard } from '@/components/AIStyleMirrorDashboard';
import { ProductModal } from '@/components/ProductModal';

import { YouCamSkinAnalysisResult, VTOResult } from '@/lib/youcam/types';
import { ColorRecommendation, OutfitItem, UserPreferences, StyleMatchEvaluation } from '@/lib/recommendation/types';
import { generateRecommendedColors } from '@/lib/recommendation/colors';
import { generateOutfitRecommendations } from '@/lib/recommendation/outfits';
import { evaluateStyleMatch } from '@/lib/recommendation/scoring';
import { X } from 'lucide-react';

type ConsultationStep = 'none' | 'upload' | 'analyzing' | 'results' | 'colors' | 'outfits' | 'vto' | 'evaluation' | 'mirror';

export default function Home() {
  const [consultationStep, setConsultationStep] = useState<ConsultationStep>('none');
  const [userImage, setUserImage] = useState<string | null>(null);
  
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [skinResult, setSkinResult] = useState<YouCamSkinAnalysisResult | null>(null);
  
  const [colors, setColors] = useState<ColorRecommendation[]>([]);
  const [userPreferences, setUserPreferences] = useState<UserPreferences>({
    occasion: 'Everyday',
    stylePreference: 'Minimal',
    fitPreference: 'Regular',
    measurements: {
      heightCm: 178,
      chestInches: 40,
      waistInches: 32,
      shoulderInches: 18,
      bodyType: 'Athletic',
    },
  });
  
  const [outfits, setOutfits] = useState<OutfitItem[]>([]);
  const [selectedOutfit, setSelectedOutfit] = useState<OutfitItem | null>(null);
  
  const [isGeneratingVTO, setIsGeneratingVTO] = useState<boolean>(false);
  const [vtoResult, setVtoResult] = useState<VTOResult | null>(null);
  const [savedTryOns, setSavedTryOns] = useState<VTOResult[]>([]);
  
  const [evaluation, setEvaluation] = useState<StyleMatchEvaluation | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Trigger skin analysis via Next.js server API route
  const handleStartAnalysis = async (imageInput: string) => {
    setUserImage(imageInput);
    setConsultationStep('analyzing');
    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/youcam/skin-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageInput }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Skin AI analysis failed.');
      }

      const data: YouCamSkinAnalysisResult = await res.json();
      setSkinResult(data);

      // Generate colors
      const recommendedColors = generateRecommendedColors(data);
      setColors(recommendedColors);

      // Generate initial outfits based on Body Measurements & Skin AI
      const recommendedOutfits = generateOutfitRecommendations(data, userPreferences);
      setOutfits(recommendedOutfits);

      setIsAnalyzing(false);
      setConsultationStep('results');
    } catch (err: any) {
      console.error('Skin Analysis Error:', err);
      setIsAnalyzing(false);
      setErrorMessage(err.message || 'We couldn\'t analyze this photo. Try a clearer front-facing image with good lighting.');
      setConsultationStep('upload');
    }
  };

  // Re-generate outfits whenever user changes preferences/measurements
  const handlePreferenceChange = (newPrefs: UserPreferences) => {
    setUserPreferences(newPrefs);
    if (skinResult) {
      const updatedOutfits = generateOutfitRecommendations(skinResult, newPrefs);
      setOutfits(updatedOutfits);
    }
  };

  // Trigger Virtual Try-On via Next.js server API route
  const handleSelectOutfitToTry = async (outfit: OutfitItem) => {
    setSelectedOutfit(outfit);
    setConsultationStep('vto');
    setIsGeneratingVTO(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/youcam/apparel-vto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personImage: userImage,
          garmentImage: outfit.garmentImageUrl,
          garmentCategory: outfit.category,
          garmentColor: outfit.primaryColor,
          garmentName: outfit.primaryGarment,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Apparel VTO failed.');
      }

      const data: VTOResult = await res.json();
      data.compatibilityScore = outfit.compatibility;
      
      setVtoResult(data);
      setSavedTryOns((prev) => {
        const exists = prev.some((item) => item.garmentName === data.garmentName);
        return exists ? prev : [data, ...prev];
      });

      // Calculate evaluation
      if (skinResult) {
        const evalData = evaluateStyleMatch(skinResult, outfit, userPreferences);
        setEvaluation(evalData);
      }

      setIsGeneratingVTO(false);
    } catch (err: any) {
      console.error('VTO Error:', err);
      setIsGeneratingVTO(false);
      setErrorMessage(err.message || 'Virtual Try-On generation failed. Please try again.');
    }
  };

  // Handle Custom Garment Upload for VTO
  const handleUploadCustomGarment = (garmentImage: string, name: string) => {
    const customOutfitItem: OutfitItem = {
      id: `custom_${Date.now()}`,
      title: name,
      lookNumber: 'Look Custom',
      category: 'Custom Upload',
      primaryGarment: name,
      brand: 'Custom Boutique',
      primaryColor: 'Custom',
      primaryColorHex: '#C5A880',
      secondaryGarment: 'Personal Style Item',
      bottomGarment: 'Neutral Denim',
      compatibility: 92,
      whyItWorks: 'Evaluated against your appearance profile to verify tone and contrast harmony.',
      imageUrl: garmentImage,
      garmentImageUrl: garmentImage,
      price: '₹2,999',
      purchaseUrl: 'https://www.uniqlo.com',
      recommendedSize: 'M (38-40)',
      bodyFitRationale: 'Custom tailored item fit',
      tags: ['Custom Upload', 'Verified Fit'],
    };

    handleSelectOutfitToTry(customOutfitItem);
  };

  const handleResetConsultation = () => {
    setConsultationStep('none');
    setUserImage(null);
    setSkinResult(null);
    setVtoResult(null);
    setSavedTryOns([]);
    setEvaluation(null);
    setSelectedOutfit(null);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] text-[#0F172A] flex flex-col font-sans selection:bg-[#0F172A] selection:text-[#FFF9F0]">
      
      {/* Editorial Navigation */}
      <Navbar onStartConsultation={() => setConsultationStep('upload')} />

      {/* Main Landing Page Experience (Active when consultation is 'none') */}
      {consultationStep === 'none' && (
        <main className="flex-1">
          <Hero onStart={() => setConsultationStep('upload')} />
          <ModelLineup />
          <Philosophy />
          <Ticker />
          <ProblemGrid onStart={() => setConsultationStep('upload')} />
          <HowItWorks onStart={() => setConsultationStep('upload')} />
          <Technology />
          <ProductPreview onStart={() => setConsultationStep('upload')} />
          <ConfidenceScore onStart={() => setConsultationStep('upload')} />
          <FinalCTA onStart={() => setConsultationStep('upload')} />
          <Footer />
        </main>
      )}

      {/* Full-Screen Interactive AI Consultation Drawer/View */}
      {consultationStep !== 'none' && (
        <div className="fixed inset-0 z-50 bg-[#FFF9F0] text-[#0F172A] overflow-y-auto flex flex-col animate-fade-in">
          
          {/* Top Neo-Brutalist Consultation Bar */}
          <div className="sticky top-0 z-50 bg-[#FFF9F0] border-b-3 border-[#0F172A] px-6 py-4 flex items-center justify-between shadow-[0px_4px_0px_0px_#0F172A]">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl font-extrabold tracking-widest text-[#0F172A]">MIRRORFIT</span>
              <span className="px-3 py-1 bg-[#D4FF00] border-2 border-[#0F172A] font-mono text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#0F172A]">
                AI Consultation
              </span>
            </div>

            <button
              onClick={handleResetConsultation}
              className="px-4 py-2 bg-white text-[#0F172A] border-2 border-[#0F172A] shadow-[3px_3px_0px_0px_#0F172A] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#E2D5F8] transition flex items-center gap-2"
            >
              <span>Return to Editorial</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Toast Notification */}
          {errorMessage && (
            <div className="bg-[#FF6B35] border-3 border-[#0F172A] text-[#FFF9F0] px-6 py-3 text-xs font-mono font-bold text-center flex items-center justify-between max-w-2xl mx-auto mt-4 rounded-xl shadow-[4px_4px_0px_0px_#0F172A]">
              <span>⚠️ {errorMessage}</span>
              <button onClick={() => setErrorMessage(null)} className="ml-4 font-bold hover:text-white">✕</button>
            </div>
          )}

          {/* Consultation Steps */}
          <div className="flex-1 py-8">
            {consultationStep === 'upload' && (
              <PhotoUpload onImageSelected={handleStartAnalysis} />
            )}

            {(consultationStep === 'analyzing' || consultationStep === 'results') && (
              <SkinAnalysisDashboard
                isAnalyzing={isAnalyzing}
                userImage={userImage}
                result={skinResult}
                onProceedToColors={() => setConsultationStep('colors')}
              />
            )}

            {consultationStep === 'colors' && (
              <ColorPaletteSection
                colors={colors}
                onProceedToOutfits={() => setConsultationStep('outfits')}
              />
            )}

            {consultationStep === 'outfits' && (
              <OutfitRecommendations
                outfits={outfits}
                userPreferences={userPreferences}
                onPreferenceChange={handlePreferenceChange}
                onSelectOutfit={handleSelectOutfitToTry}
                onUploadCustomGarment={handleUploadCustomGarment}
              />
            )}

            {consultationStep === 'vto' && (
              <VirtualTryOnSection
                isGenerating={isGeneratingVTO}
                userImage={userImage}
                selectedOutfit={selectedOutfit}
                vtoResult={vtoResult}
                savedTryOns={savedTryOns}
                onSelectSavedTryOn={(res) => setVtoResult(res)}
                onProceedToEvaluation={() => setConsultationStep('evaluation')}
              />
            )}

            {consultationStep === 'evaluation' && evaluation && selectedOutfit && skinResult && (
              <StyleEvaluation
                evaluation={evaluation}
                outfit={selectedOutfit}
                skinResult={skinResult}
                onProceedToMirror={() => setConsultationStep('mirror')}
                onShopNow={() => setIsProductModalOpen(true)}
              />
            )}

            {consultationStep === 'mirror' && (
              <AIStyleMirrorDashboard
                skinResult={skinResult}
                vtoResult={vtoResult}
                outfit={selectedOutfit}
                colors={colors}
                evaluation={evaluation}
                onShopNow={() => setIsProductModalOpen(true)}
                onRestart={handleResetConsultation}
              />
            )}
          </div>

        </div>
      )}

      {/* Mock Product Checkout Modal */}
      <ProductModal
        outfit={selectedOutfit}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
      />

    </div>
  );
}
