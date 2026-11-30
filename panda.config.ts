import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { obsidianPreset } from './src/preset';

export default defineConfig({
  presets: [presetBase, obsidianPreset],
  preflight: true,
  jsxFramework: 'react',
  include: ['./src/**/*.{ts,tsx}'],
  exclude: [],
  outdir: 'styled-system',
});
