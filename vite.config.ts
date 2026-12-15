import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react()],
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
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) {
              return undefined;
            }
            if (id.includes('@ark-ui')) {
              return 'ark-ui';
            }
            if (id.includes('lucide-react')) {
              return 'lucide';
            }
            if (id.includes('react-dom') || id.includes('/react/') || id.endsWith('/react')) {
              return 'react-vendor';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
