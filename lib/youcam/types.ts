export interface SkinAnalysisMetric {
  id: string;
  name: string;
  score: number; // 0 - 100
  status: 'excellent' | 'good' | 'fair';
  description: string;
  recommendation?: string;
  visualOverlayUrl?: string;
}

export interface YouCamSkinAnalysisResult {
  overallScore: number;
  label: string;
  undertone: 'warm' | 'cool' | 'neutral';
  toneCategory: 'Fair' | 'Medium' | 'Rich' | 'Deep';
  textureRating: number;
  clarityRating: number;
  toneUniformity: number;
  metrics: SkinAnalysisMetric[];
  appearanceTags: string[];
  summaryStatement: string;
  timestamp: string;
}

export interface VTORequest {
  personImage: string; // base64 or URL
  garmentImage: string; // base64 or URL
  garmentCategory?: 'shirt' | 't-shirt' | 'jacket' | 'overshirt' | 'dress' | 'blazer';
  garmentColor?: string;
  garmentName?: string;
}

export interface VTOResult {
  id: string;
  tryOnImageUrl: string;
  garmentName: string;
  garmentCategory: string;
  garmentColor: string;
  timestamp: string;
  compatibilityScore: number;
}
