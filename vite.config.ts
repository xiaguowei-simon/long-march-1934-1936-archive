import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function precacheManifestPlugin(): Plugin {
  return {
    name: 'precache-manifest-plugin',
    generateBundle(_, bundle) {
      const files = Object.keys(bundle)
        .filter((file) => !file.endsWith('.map'))
        .map((file) => `./${file}`);
      const payload = {
        version: 'long-march-archive-v1',
        files: ['./', './index.html', './manifest.webmanifest', './icons/icon-192.svg', './icons/icon-512.svg', ...files],
      };
      this.emitFile({
        type: 'asset',
        fileName: 'precache-manifest.json',
        source: JSON.stringify(payload, null, 2),
      });
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react(), precacheManifestPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
