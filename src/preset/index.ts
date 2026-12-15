import { createForgekitPreset } from "./create-preset"

export { createForgekitPreset, type ForgekitPresetOptions } from "./create-preset"

export const forgekitPreset = createForgekitPreset({ name: "forgekit-ui" })

/** Backward-compatible alias; prefer `forgekitPreset`. */
export const obsidianPreset = forgekitPreset
