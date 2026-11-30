import { useEffect, useState } from 'react';
import { loadComponentSource } from '../../shared/catalog/component-source-loader';

interface LoadedSourceState {
  componentId: string;
  code: string;
}

export function useComponentSource(componentId: string) {
  const [loaded, setLoaded] = useState<LoadedSourceState | null>(null);

  useEffect(() => {
    let cancelled = false;

    loadComponentSource(componentId)
      .then((code) => {
        if (!cancelled) {
          setLoaded({ componentId, code });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoaded({
            componentId,
            code: `// Failed to load source for "${componentId}"`,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [componentId]);

  const isCurrent = loaded?.componentId === componentId;
  return {
    source: isCurrent ? loaded.code : null,
    loading: !isCurrent,
  };
}
