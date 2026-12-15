
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      // Nominatim location search and reverse geocoding
      '/api/nominatim': {
        target: 'https://nominatim.openstreetmap.org',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/nominatim/, ''),
      },

      // Primary Overpass API
      '/api/overpass': {
        target: 'https://overpass-api.de',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/overpass/, '/api/interpreter'),
      },

      // Overpass fallback server 1
      '/api/overpass-kumi': {
        target: 'https://overpass.kumi.systems',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/overpass-kumi/, '/api/interpreter'),
      },

      // Overpass fallback server 2
      '/api/overpass-nchc': {
        target: 'https://overpass.nchc.org.tw',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/overpass-nchc/, '/api/interpreter'),
      },
    },
  },
});
