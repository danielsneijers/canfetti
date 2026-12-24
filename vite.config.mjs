import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));

// Builds the library, next to the demo page in dist
const lib = {
  emptyOutDir: false,
  lib: {
    entry: path('./src/Canfetti.js'),
    name: 'Canfetti',
    formats: ['umd', 'es'],
    fileName: (format) => (format === 'es' ? 'canfetti.mjs' : 'canfetti.js'),
  },
};

// Fixed file name, as dist is committed and deployed to GitHub Pages
const demo = {
  emptyOutDir: true,
  rollupOptions: { output: { entryFileNames: 'demo.js' } },
};

export default defineConfig(({ mode }) => ({
  root: path('./demo'),
  base: './',
  build: { outDir: path('./dist'), ...(mode === 'lib' ? lib : demo) },
  test: { root: path('./'), environment: 'happy-dom' },
}));
