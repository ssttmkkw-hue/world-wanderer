import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build runs from any folder or static host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1500,
    // Fonts are inlined so the build stays under static hosts' file-count limits.
    assetsInlineLimit: (file: string) => (/\.woff2$/.test(file) ? true : /\.woff$/.test(file) ? false : undefined),
  },
});
