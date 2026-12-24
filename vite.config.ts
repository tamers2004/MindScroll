import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://<user>.github.io/MindScroll/
export default defineConfig({
  base: '/MindScroll/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
