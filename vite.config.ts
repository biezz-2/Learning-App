import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  root: '.',
  base: './',
  publicDir: 'public',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@src': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3000,
    allowedHosts: true,
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  preview: {
    port: 3000,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/firebase')) {
            return 'firebase';
          }
          if (id.includes('node_modules/katex') || id.includes('rehype-katex')) {
            return 'katex';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/lucide-react')) {
            return 'react-vendor';
          }
          if (id.includes('/src/content/subjects/')) {
            const match = id.match(/subjects\/([a-z0-9-]+)\.ts/);
            if (match?.[1]) {
              return `content-${match[1]}`;
            }
          }
          return undefined;
        },
      },
    },
  },
});
