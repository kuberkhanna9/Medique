// Expo exposes EXPO_PUBLIC_* variables to the app. Keep local values in .env.
export const GEMINI_CONFIG = {
  API_KEY: process.env.EXPO_PUBLIC_GEMINI_API_KEY || '',
  API_URL: process.env.EXPO_PUBLIC_GEMINI_API_URL || '',
};

export const GOOGLE_MAPS_CONFIG = {
  API_KEY: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '',
};

export const PDF_EXTRACT_URL =
  process.env.EXPO_PUBLIC_PDF_EXTRACT_URL || 'http://localhost:4000/extract-text';
