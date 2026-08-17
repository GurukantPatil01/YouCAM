import { BodyMeasurements, BodyAnalysisResult } from './measurements';

export type { BodyMeasurements, BodyAnalysisResult };

export interface ColorRecommendation {
  name: string;
  hex: string;
  matchRating: 'Excellent Match' | 'Great Match' | 'Harmonious Match';
  compatibilityScore: number;
  explanation: string;
  accentTextHex?: string;
}

export type OccasionType = 'Everyday' | 'College' | 'Date' | 'Office' | 'Party' | 'Wedding' | 'Travel';
export type StylePreferenceType = 'Minimal' | 'Classic' | 'Streetwear' | 'Smart Casual' | 'Bold' | 'Traditional';
export type FitPreferenceType = 'Relaxed' | 'Regular' | 'Slim' | 'Oversized';

export interface UserPreferences {
  occasion: OccasionType;
  stylePreference: StylePreferenceType;
  fitPreference: FitPreferenceType;
  measurements?: BodyMeasurements;
}

export interface OutfitItem {
  id: string;
  title: string;
  lookNumber: string;
  category: string;
  primaryGarment: string;
  brand: string;
  primaryColor: string;
  primaryColorHex: string;
  secondaryGarment: string;
  bottomGarment: string;
  compatibility: number;
  whyItWorks: string;
  imageUrl: string;
  garmentImageUrl: string;
  price: string;
  purchaseUrl: string;
  recommendedSize: string;
  bodyFitRationale: string;
  tags: string[];
}

export interface StyleMatchEvaluation {
  overallScore: number;
  colorHarmony: number;
  contrastScore: number;
  styleCompatibility: number;
  ratingLabel: string;
  whyItWorksSummary: string;
  highlights: string[];
}
