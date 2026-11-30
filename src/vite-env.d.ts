/// <reference types="vite/client" />

// Non-empty ambient so TS7 `noUncheckedSideEffectImports` accepts CSS side-effect imports.
// Vite's `declare module '*.css' {}` alone is treated as an empty module under that check.
declare module '*.css';
