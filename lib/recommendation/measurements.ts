export type BodySilhouette = 'Athletic' | 'Lean' | 'Regular' | 'Hourglass' | 'Broad';

export interface BodyMeasurements {
  heightCm: number; // e.g. 178
  chestInches: number; // e.g. 40
  waistInches: number; // e.g. 32
  shoulderInches: number; // e.g. 18
  bodyType: BodySilhouette;
}

export interface BodyAnalysisResult {
  recommendedSize: string; // e.g. "Size M (40R)"
  dropRatio: number; // chest - waist
  bodyShapeLabel: string; // e.g. "V-Taper Athletic Profile"
  fitAdvice: string;
  collarSize: string;
  trouserWaist: string;
}

export function analyzeBodyProportions(measurements: BodyMeasurements): BodyAnalysisResult {
  const { chestInches, waistInches, heightCm, shoulderInches, bodyType } = measurements;

  // Determine standard recommended clothing size
  let recommendedSize = 'M (38-40)';
  if (chestInches < 36) {
    recommendedSize = 'XS (34)';
  } else if (chestInches <= 38) {
    recommendedSize = 'S (36)';
  } else if (chestInches <= 41) {
    recommendedSize = 'M (38-40)';
  } else if (chestInches <= 44) {
    recommendedSize = 'L (42)';
  } else {
    recommendedSize = 'XL (44-46)';
  }

  const dropRatio = chestInches - waistInches;
  let bodyShapeLabel = 'Balanced Regular Silhouette';
  let fitAdvice = 'Standard tailored fits elongate your torso naturally.';

  if (dropRatio >= 7 || bodyType === 'Athletic') {
    bodyShapeLabel = 'Athletic V-Taper Silhouette';
    fitAdvice = 'Structured shoulders with a slightly tapered waist eliminate excess fabric bunching.';
  } else if (dropRatio <= 3 || bodyType === 'Broad') {
    bodyShapeLabel = 'Broad / Relaxed Frame';
    fitAdvice = 'Straight-cut overshirts and relaxed outerwear provide structured comfort.';
  } else if (bodyType === 'Lean') {
    bodyShapeLabel = 'Slender / Tall Frame';
    fitAdvice = 'Layered collars and medium-weight fabrics add visual dimension to your frame.';
  }

  return {
    recommendedSize,
    dropRatio,
    bodyShapeLabel,
    fitAdvice,
    collarSize: `${Math.round(chestInches * 0.4)}"`,
    trouserWaist: `${waistInches}"`,
  };
}
