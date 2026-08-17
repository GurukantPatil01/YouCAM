import { YouCamSkinAnalysisResult } from '../youcam/types';
import { ColorRecommendation } from './types';

export function generateRecommendedColors(skinResult: YouCamSkinAnalysisResult): ColorRecommendation[] {
  const isWarm = skinResult.undertone === 'warm';
  
  return [
    {
      name: 'OLIVE',
      hex: '#556B2F',
      matchRating: 'Excellent Match',
      compatibilityScore: isWarm ? 96 : 91,
      explanation: 'Creates a rich, harmonious contrast with your appearance profile.',
      accentTextHex: '#FFFFFF',
    },
    {
      name: 'RUST',
      hex: '#B7410E',
      matchRating: 'Excellent Match',
      compatibilityScore: isWarm ? 94 : 89,
      explanation: 'Adds natural warmth and vibrant structural contrast to your complexion.',
      accentTextHex: '#FFFFFF',
    },
    {
      name: 'CAMEL',
      hex: '#C19A6B',
      matchRating: 'Great Match',
      compatibilityScore: 92,
      explanation: 'Subtle neutral shade that elevates softness and tone clarity.',
      accentTextHex: '#000000',
    },
    {
      name: 'DEEP NAVY',
      hex: '#1B263B',
      matchRating: 'Excellent Match',
      compatibilityScore: 95,
      explanation: 'Provides authoritative, sleek definition while maintaining color balance.',
      accentTextHex: '#FFFFFF',
    },
    {
      name: 'CREAM',
      hex: '#F5F2EB',
      matchRating: 'Harmonious Match',
      compatibilityScore: 90,
      explanation: 'Soft off-white base that illuminates overall facial brightness.',
      accentTextHex: '#1F2937',
    },
    {
      name: 'CHARCOAL',
      hex: '#2F3E46',
      matchRating: 'Great Match',
      compatibilityScore: 91,
      explanation: 'Versatile deep gray providing timeless sophistication without harshness.',
      accentTextHex: '#FFFFFF',
    },
    {
      name: 'BURGUNDY',
      hex: '#6B1D2F',
      matchRating: 'Great Match',
      compatibilityScore: isWarm ? 93 : 88,
      explanation: 'Deep wine tone that complements skin clarity and adds depth.',
      accentTextHex: '#FFFFFF',
    },
  ];
}
