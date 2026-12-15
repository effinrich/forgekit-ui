import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { forgekitPreset } from './src/preset';

export default defineConfig({
  presets: [presetBase, forgekitPreset],
  preflight: true,
  jsxFramework: 'react',
  include: ['./src/**/*.{ts,tsx}'],
  exclude: [],
  outdir: 'styled-system',
});
