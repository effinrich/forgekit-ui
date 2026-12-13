import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

const EXTERNAL_PACKAGES = [
  /^react(\/.*)?$/,
  /^react-dom(\/.*)?$/,
  /^@ark-ui\/react(\/.*)?$/,
  /^lucide-react(\/.*)?$/,
  /^@pandacss\/dev(\/.*)?$/,
];

export default defineConfig({
  publicDir: false,
  plugins: [
    react(),
    {
      name: 'emit-forgekit-styles-css',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) {
          return;
        }
        const rootDir = import.meta.dirname;
        const outDir = path.resolve(rootDir, 'dist-lib');
        const pandaCssPath = path.resolve(rootDir, 'src/styles/panda.css');
        const baseCssPath = path.resolve(rootDir, 'src/index.css');
        const pandaCss = fs.readFileSync(pandaCssPath, 'utf8');
        const baseCss = fs
          .readFileSync(baseCssPath, 'utf8')
          .replace(/^@import\s+['"]\.\/styles\/panda\.css['"];\s*/m, '');
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(
          path.resolve(outDir, 'styles.css'),
          `${pandaCss.trimEnd()}\n\n${baseCss.trimStart()}`,
          'utf8'
        );
      },
    },
  ],
  resolve: {
    alias: [
      {
        find: /^forgekit-ui$/,
        replacement: path.resolve(import.meta.dirname, 'src/shared/ui/index.ts'),
      },
      { find: '@', replacement: path.resolve(import.meta.dirname, '.') },
      { find: 'styled-system', replacement: path.resolve(import.meta.dirname, 'styled-system') },
    ],
  },
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    sourcemap: true,
    target: 'es2022',
    lib: {
      entry: {
        index: path.resolve(import.meta.dirname, 'src/lib/index.ts'),
        blocks: path.resolve(import.meta.dirname, 'src/lib/blocks.ts'),
        preset: path.resolve(import.meta.dirname, 'src/lib/preset.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: EXTERNAL_PACKAGES,
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
      },
    },
  },
});
