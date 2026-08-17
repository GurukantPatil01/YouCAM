/**
 * Helpers for preparing and encoding image data for Perfect Corp YouCam APIs
 */

export function ensureBase64DataUrl(input: string): string {
  if (input.startsWith('data:image/')) {
    return input;
  }
  // Assume jpeg if raw base64 string
  return `data:image/jpeg;base64,${input}`;
}

export function extractRawBase64(dataUrl: string): string {
  if (dataUrl.includes(',')) {
    return dataUrl.split(',')[1];
  }
  return dataUrl;
}

/**
 * Validates selfie image constraints for YouCam Skin AI
 */
export function validateSelfie(imageData: string): { valid: boolean; error?: string } {
  if (!imageData || imageData.length < 100) {
    return { valid: false, error: 'Please upload a valid image file.' };
  }
  return { valid: true };
}
