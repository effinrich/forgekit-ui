import { createForgekitPreset } from "./create-preset"

export { createForgekitPreset, type ForgekitPresetOptions } from "./create-preset"

export const obsidianPreset = createForgekitPreset({ name: "forgekit-ui" })

export const forgekitPreset = obsidianPreset
