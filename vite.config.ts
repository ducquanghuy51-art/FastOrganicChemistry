import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const pkgRoot = path.resolve(__dirname, 'src/packages/fastorganicchemistry');

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    worker: {
      format: 'es' as const,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        'fastorganicchemistry/ir': path.resolve(pkgRoot, 'ir/index.ts'),
        'fastorganicchemistry/svg': path.resolve(pkgRoot, 'drivers/svg/index.ts'),
        'fastorganicchemistry/canvas': path.resolve(pkgRoot, 'drivers/canvas/index.ts'),
        'fastorganicchemistry/themes': path.resolve(pkgRoot, 'themes/index.ts'),
        'fastorganicchemistry/errors': path.resolve(pkgRoot, 'errors/index.ts'),
        'fastorganicchemistry/serialization': path.resolve(pkgRoot, 'serialization/index.ts'),
        'fastorganicchemistry/types': path.resolve(pkgRoot, 'types/index.ts'),
        'fastorganicchemistry': path.resolve(pkgRoot, 'index.ts'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
