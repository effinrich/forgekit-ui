import type { ReactNode } from "react";
import { DATA_DISPLAY_PREVIEWS } from "./data-display-previews";
import { FORMS_PREVIEWS } from "./forms-previews";
import { NAVIGATION_PREVIEWS } from "./navigation-previews";
import { OVERLAYS_PREVIEWS } from "./overlays-previews";
import { PRIMITIVES_PREVIEWS } from "./primitives-previews";

const ALL_COMPONENT_PREVIEWS: Record<string, () => ReactNode> = {
  ...PRIMITIVES_PREVIEWS,
  ...FORMS_PREVIEWS,
  ...OVERLAYS_PREVIEWS,
  ...NAVIGATION_PREVIEWS,
  ...DATA_DISPLAY_PREVIEWS,
};

export function renderComponentPreview(componentId: string): ReactNode {
  const renderer = ALL_COMPONENT_PREVIEWS[componentId];
  return renderer ? renderer() : null;
}

export function hasComponentPreview(componentId: string): boolean {
  return componentId in ALL_COMPONENT_PREVIEWS;
}
