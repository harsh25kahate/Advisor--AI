export default {
  expo: {
    name: 'myproject',
    slug: 'myproject',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    scheme: 'myproject',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    ios: { supportsTablet: true },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/icon.png',
        backgroundColor: '#ffffff',
      },
      edgeToEdgeEnabled: true,
    },
    web: { bundler: 'metro', output: 'static', favicon: './assets/icon.png' },
    plugins: [
      [
        'expo-splash-screen',
        {
          image: './assets/icon.png',
          imageWidth: 200,
          resizeMode: 'contain',
          backgroundColor: '#ffffff',
        },
      ],
    ],
    extra: {
      EMBED_API_URL: 'https://ai-proxy-mauve.vercel.app/api/embed',
      GOOGLE_EMBEDDING_MODEL: 'text-embedding-004',
    },
  },
};
