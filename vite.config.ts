import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  root: __dirname,
  base: '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@web': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: path.resolve(__dirname, './dist'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 600,
  },
  server: {
    port: 5174,
    strictPort: true,
    host: 'localhost',
  },
  ssgOptions: {
    entry: 'src/main.tsx',
    dirStyle: 'nested',
    script: 'async',
    formatting: 'none',
    // GitHub Pages serves nested pages at /page/ (it 301s /page there), so render each
    // route at that URL to keep the prerendered HTML in step with the browser. Also
    // prerender the catch-all NotFound route as a real 404 page.
    includedRoutes: (paths) => [
      ...paths.map((p) => (p.endsWith('/') ? p : `${p}/`)),
      '/404',
    ],
  },
  clearScreen: false,
});
