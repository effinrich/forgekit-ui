import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const preinstalledChromium =
  '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell';
const executablePath = fs.existsSync(preinstalledChromium) ? preinstalledChromium : undefined;

const arkSubpaths = [
  '@ark-ui/react/accordion',
  '@ark-ui/react/angle-slider',
  '@ark-ui/react/avatar',
  '@ark-ui/react/carousel',
  '@ark-ui/react/checkbox',
  '@ark-ui/react/clipboard',
  '@ark-ui/react/collapsible',
  '@ark-ui/react/collection',
  '@ark-ui/react/color-picker',
  '@ark-ui/react/combobox',
  '@ark-ui/react/date-input',
  '@ark-ui/react/date-picker',
  '@ark-ui/react/dialog',
  '@ark-ui/react/download-trigger',
  '@ark-ui/react/editable',
  '@ark-ui/react/factory',
  '@ark-ui/react/field',
  '@ark-ui/react/fieldset',
  '@ark-ui/react/file-upload',
  '@ark-ui/react/floating-panel',
  '@ark-ui/react/highlight',
  '@ark-ui/react/hover-card',
  '@ark-ui/react/image-cropper',
  '@ark-ui/react/json-tree-view',
  '@ark-ui/react/listbox',
  '@ark-ui/react/marquee',
  '@ark-ui/react/menu',
  '@ark-ui/react/navigation-menu',
  '@ark-ui/react/number-input',
  '@ark-ui/react/pagination',
  '@ark-ui/react/password-input',
  '@ark-ui/react/pin-input',
  '@ark-ui/react/popover',
  '@ark-ui/react/progress',
  '@ark-ui/react/qr-code',
  '@ark-ui/react/radio-group',
  '@ark-ui/react/rating-group',
  '@ark-ui/react/scroll-area',
  '@ark-ui/react/segment-group',
  '@ark-ui/react/select',
  '@ark-ui/react/signature-pad',
  '@ark-ui/react/slider',
  '@ark-ui/react/splitter',
  '@ark-ui/react/steps',
  '@ark-ui/react/swap',
  '@ark-ui/react/switch',
  '@ark-ui/react/tabs',
  '@ark-ui/react/tags-input',
  '@ark-ui/react/timer',
  '@ark-ui/react/toast',
  '@ark-ui/react/toc',
  '@ark-ui/react/toggle',
  '@ark-ui/react/toggle-group',
  '@ark-ui/react/tooltip',
  '@ark-ui/react/tour',
  '@ark-ui/react/tree-view',
];

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [...arkSubpaths, 'lucide-react'],
  },
  resolve: {
    alias: [
      { find: /^forgekit-ui$/, replacement: path.resolve(dirname, 'src/shared/ui/index.ts') },
      { find: '@', replacement: path.resolve(dirname, '.') },
      { find: 'styled-system', replacement: path.resolve(dirname, 'styled-system') },
    ],
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(
              executablePath
                ? {
                    launchOptions: {
                      executablePath,
                      args: ['--no-sandbox', '--disable-setuid-sandbox'],
                    },
                  }
                : undefined,
            ),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
