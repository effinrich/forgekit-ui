import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { obsidianPreset } from './src/preset';

export default defineConfig({
  presets: [presetBase, obsidianPreset],
  preflight: true,
  jsxFramework: 'react',
  outExtension: 'js',
  include: ['./src/shared/ui/**/*.{ts,tsx}', './src/shared/blocks/**/*.{ts,tsx}'],
  exclude: ['**/*.stories.{ts,tsx}', './src/shared/blocks/block-source-loader.ts'],
  outdir: 'styled-system',
});
