import { YouCamSkinAnalysisResult } from '../youcam/types';
import { OutfitItem, StyleMatchEvaluation, UserPreferences } from './types';

export function evaluateStyleMatch(
  skinResult: YouCamSkinAnalysisResult,
  outfit: OutfitItem,
  prefs?: UserPreferences
): StyleMatchEvaluation {
  const isWarm = skinResult.undertone === 'warm';
  
  // Calculate breakdown scores
  let colorHarmony = 95;
  if (outfit.primaryColor.toLowerCase().includes('olive') && isWarm) {
    colorHarmony = 96;
  } else if (outfit.primaryColor.toLowerCase().includes('navy')) {
    colorHarmony = 94;
  } else if (outfit.primaryColor.toLowerCase().includes('rust')) {
    colorHarmony = 92;
  }

  const contrastScore = 92;
  const styleCompatibility = 94;
  const overallScore = Math.round((colorHarmony * 0.4) + (contrastScore * 0.3) + (styleCompatibility * 0.3));

  const highlights = [
    '✓ Strong Color Match',
    '✓ Balanced Contrast',
    '✓ Versatile Style',
    '✓ Recommended for your profile',
  ];

  if (prefs?.occasion) {
    highlights.push(`✓ Tailored for ${prefs.occasion}`);
  }

  return {
    overallScore,
    colorHarmony,
    contrastScore,
    styleCompatibility,
    ratingLabel: overallScore >= 93 ? 'Excellent Match' : 'Superior Match',
    whyItWorksSummary: `The ${outfit.primaryColor.toLowerCase()} tone creates a harmonious relationship with your ${skinResult.undertone} appearance profile, while the neutral base adds contrast and structure.`,
    highlights,
  };
}
