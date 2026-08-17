import { YouCamSkinAnalysisResult } from '../youcam/types';
import { OutfitItem, UserPreferences } from './types';
import { analyzeBodyProportions, BodyMeasurements } from './measurements';

export function generateOutfitRecommendations(
  skinResult: YouCamSkinAnalysisResult,
  prefs: UserPreferences
): OutfitItem[] {
  const isWarm = skinResult.undertone === 'warm';

  // Default measurements if unprovided
  const measurements: BodyMeasurements = prefs.measurements || {
    heightCm: 178,
    chestInches: 40,
    waistInches: 32,
    shoulderInches: 18,
    bodyType: 'Athletic',
  };

  const bodyAnalysis = analyzeBodyProportions(measurements);

  let look1: OutfitItem = {
    id: 'look_01',
    title: 'Olive Heavyweight Overshirt',
    lookNumber: `Look 01 — ${prefs.occasion || 'Everyday'}`,
    category: 'Overshirt',
    primaryGarment: 'Olive Utility Canvas Overshirt',
    brand: 'Uniqlo / Mango Man',
    primaryColor: 'Olive',
    primaryColorHex: '#556B2F',
    secondaryGarment: 'Heavyweight White Layering Tee',
    bottomGarment: 'Raw Denim Tapered Jeans',
    compatibility: isWarm ? 95 : 91,
    whyItWorks: `Warm olive harmonizes with your ${skinResult.undertone} undertone while the ${bodyAnalysis.recommendedSize} fit accommodates your ${measurements.chestInches}" chest and ${measurements.waistInches}" waist cleanly.`,
    imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    garmentImageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    price: '₹2,499',
    purchaseUrl: 'https://www.uniqlo.com',
    recommendedSize: bodyAnalysis.recommendedSize,
    bodyFitRationale: `${bodyAnalysis.bodyShapeLabel}: Tapered shoulder-to-waist cut prevents excess fabric bulk.`,
    tags: ['Measurement Match', 'Skin Tone Harmony', 'Tapered Fit'],
  };

  let look2: OutfitItem = {
    id: 'look_02',
    title: 'Deep Navy Tailored Oxford',
    lookNumber: `Look 02 — ${prefs.stylePreference || 'Smart Casual'}`,
    category: 'Tailored Shirt',
    primaryGarment: 'Deep Navy Italian Cotton Oxford Shirt',
    brand: 'Massimo Dutti / Zara',
    primaryColor: 'Deep Navy',
    primaryColorHex: '#1B263B',
    secondaryGarment: 'Cream Inner Tee',
    bottomGarment: 'Pleated Cream Trousers',
    compatibility: 93,
    whyItWorks: `Navy provides structural authority against your skin clarity index (${skinResult.clarityRating}/100), with collar proportion set for ${bodyAnalysis.collarSize}.`,
    imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
    garmentImageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
    price: '₹2,899',
    purchaseUrl: 'https://www.zara.com',
    recommendedSize: bodyAnalysis.recommendedSize,
    bodyFitRationale: `Collar size ${bodyAnalysis.collarSize} & Trouser Waist ${bodyAnalysis.trouserWaist} offer optimal formal comfort.`,
    tags: ['Tailored Fit', 'Complexion Clarity', 'Verified Sizing'],
  };

  let look3: OutfitItem = {
    id: 'look_03',
    title: 'Rust Canvas Outerwear',
    lookNumber: 'Look 03 — Statement',
    category: 'Outerwear',
    primaryGarment: 'Rust Warm Texture Canvas Jacket',
    brand: 'ASOS / H&M Edition',
    primaryColor: 'Rust',
    primaryColorHex: '#B7410E',
    secondaryGarment: 'Charcoal Crewneck Top',
    bottomGarment: 'Washed Black Slim Trousers',
    compatibility: isWarm ? 90 : 88,
    whyItWorks: `Rust amplifies warm undertone glow while adding structured shoulder definition for ${measurements.shoulderInches}" shoulder span.`,
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    garmentImageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    price: '₹3,299',
    purchaseUrl: 'https://www.asos.com',
    recommendedSize: bodyAnalysis.recommendedSize,
    bodyFitRationale: `Shoulder width ${measurements.shoulderInches}" supported with clean structured armhole seam.`,
    tags: ['Statement Piece', 'Shoulder Support', 'Color Pop'],
  };

  return [look1, look2, look3];
}
