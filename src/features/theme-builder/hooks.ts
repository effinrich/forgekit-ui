import { useEffect } from 'react';
import { buildThemeOverrideCss } from '../../shared/theme/theme-presets';
import type { ThemeBuilderConfig } from '../../shared/types/design-system';

const STYLE_ELEMENT_ID = 'forgekit-theme-overrides';

export function useThemeBuilderStyleSheet(config: ThemeBuilderConfig, active: boolean) {
  useEffect(() => {
    const existing = document.getElementById(STYLE_ELEMENT_ID);

    if (!active && !config.applyGlobally) {
      if (existing) {
        existing.remove();
      }
      return;
    }

    const styleEl =
      existing instanceof HTMLStyleElement
        ? existing
        : (() => {
            const created = document.createElement('style');
            created.id = STYLE_ELEMENT_ID;
            document.head.appendChild(created);
            return created;
          })();

    const scope = config.applyGlobally ? 'global' : 'preview';
    styleEl.textContent = buildThemeOverrideCss(config, scope);

    return () => {
      if (!config.applyGlobally) {
        const node = document.getElementById(STYLE_ELEMENT_ID);
        if (node) {
          node.remove();
        }
      }
    };
  }, [config, active]);
}
