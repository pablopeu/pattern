import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'share-assets-manifest',
      generateBundle(_options, bundle) {
        // Paths are relative to the site root, independent of Vite's public base.
        this.emitFile({
          type: 'asset',
          fileName: 'assets-manifest.json',
          source: JSON.stringify({
            scripts: Object.values(bundle)
              .filter((entry) => entry.type === 'chunk' && entry.isEntry)
              .map((entry) => entry.fileName),
            styles: Object.keys(bundle).filter((file) => file.endsWith('.css')),
          }),
        });
      },
    },
  ],
  base: process.env.BASE_PATH || './',
  server: {
    // Backend PHP de publicaciones (desarrollo y E2E). En producción sirve Apache/PHP.
    proxy: {
      // Anclados: '/s' a secas capturaría '/src' y '/site.webmanifest'.
      '^/api/': process.env.PATTERN_PHP || 'http://127.0.0.1:8180',
      '^/api$': process.env.PATTERN_PHP || 'http://127.0.0.1:8180',
      '^/s/': process.env.PATTERN_PHP || 'http://127.0.0.1:8180',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/paper/')) return 'geometry';
          if (id.includes('/node_modules/clipper-lib/')) return 'clipping';
          if (id.includes('/node_modules/zod/')) return 'schema';
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'interface';
        },
      },
    },
  },
  test: { include: ['src/**/*.test.ts'], environment: 'node' },
});
