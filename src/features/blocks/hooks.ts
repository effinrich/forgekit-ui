import { useEffect, useState } from "react";
import { loadBlockSource } from "../../shared/blocks/block-source-loader";

interface LoadedBlockState {
  blockId: string;
  code: string;
}

export function useBlockSource(blockId: string) {
  const [loaded, setLoaded] = useState<LoadedBlockState | null>(null);

  useEffect(() => {
    let cancelled = false;

    loadBlockSource(blockId)
      .then((code) => {
        if (!cancelled) {
          setLoaded({ blockId, code });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoaded({
            blockId,
            code: `// Failed to load source for block "${blockId}"`,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [blockId]);

  const isCurrent = loaded?.blockId === blockId;
  return {
    source: isCurrent ? loaded.code : null,
    loading: !isCurrent,
  };
}
