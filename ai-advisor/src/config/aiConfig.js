import Constants from 'expo-constants';

function resolveExtra() {
  const fromExpoConfig = Constants?.expoConfig?.extra;
  const fromManifest = Constants?.manifest?.extra;
  return fromExpoConfig || fromManifest || {};
}

const extra = resolveExtra();

export const AI_CONFIG = {
  GOOGLE: {
    MODELS: {
      EMBEDDING: extra.GOOGLE_EMBEDDING_MODEL || 'text-embedding-004',//Model of Gemini 
    },
    EMBED_API_URL: extra.EMBED_API_URL || 'https://ai-proxy-mauve.vercel.app/api/embed',//URL of the API_KEY
  },
};

export default { AI_CONFIG };