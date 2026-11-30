const rawBlockSources = import.meta.glob<string>(
  ["./*/*.tsx", "!./*/*.stories.tsx", "!./*/*.test.tsx"],
  {
    query: "?raw",
    import: "default",
  },
);

export async function loadBlockSource(blockId: string): Promise<string> {
  const key = `./${blockId}/${blockId}.tsx`;
  const loader = rawBlockSources[key];
  if (!loader) {
    return `// Source file not found for block "${blockId}"`;
  }
  return loader();
}
