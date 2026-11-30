import { COMPONENT_REGISTRY } from "./component-registry";
import type { ComponentCatalogItem } from "../types/design-system";

const rawComponentModules = import.meta.glob<string>(["../ui/*/*.tsx", "!../ui/*/*.stories.tsx"], {
  query: "?raw",
  import: "default",
});

export interface ComponentAnatomyRow {
  part: string;
  slotKey: string;
  role: string;
  contract: string;
}

const PART_ROLE_MAP: Record<string, string> = {
  Root: "State machine provider and slot recipe context root",
  Trigger: "Interactive trigger element controlling open or active state",
  Content: "Primary styled surface rendered when active or open",
  Positioner: "Floating-UI anchored layout container managing viewport collisions",
  Backdrop: "Modal scrim layer dimming underlying workspace content",
  Header: "Top structural band holding titles and metadata",
  Title: "Accessible heading linked via aria-labelledby",
  Description: "Accessible supporting copy linked via aria-describedby",
  Body: "Primary scrollable or padded content container",
  Footer: "Bottom action row aligned to surface boundaries",
  CloseTrigger: "Accessible dismiss button restoring focus to trigger",
  Label: "Form or widget label bound to control ID",
  Control: "Interactive wrapper grouping input and accessory triggers",
  Input: "Text or value entry control styled via semantic tokens",
  Indicator: "Visual state icon rotating or toggling on data-state",
  Item: "Selectable or repeatable collection row element",
  ItemText: "Primary readable label inside a collection item",
  ItemIndicator: "Selection checkmark or active marker for an item",
  Track: "Background rail for sliders, switches, or progress meters",
  Range: "Filled active value segment along a track",
  Thumb: "Draggable handle with keyboard arrow support",
  HiddenInput: "Native hidden form element syncing state with HTML forms",
  HiddenSelect: "Native hidden select element syncing form submission",
  ClearTrigger: "One-click control resetting current value or selection",
  Context: "Render-prop escape hatch exposing live machine API state",
  List: "Ordered or unordered structural container for navigation items",
  Link: "Interactive anchor slot with aria-current and focus-visible styling",
  Separator: "Hairline structural divider between adjacent groups",
  Dot: "Semantic status circle rendered with explicit text label",
  Pulse: "Optional compositor-only scale/opacity animation ring",
  Handle: "Grab bar or resize grip handle with directional cursor",
  Viewport: "Clipped overflow region for scrolling, cropping, or marquee content",
  Selection: "Interactive region frame supporting drag and resize",
  Area: "2D interactive coordinate canvas or formatted display readout",
  Segment: "Individual editable field segment or SVG stroke layer",
  SegmentGroup: "Composite group coordinating keyboard focus across segments",
  Actions: "Container grouping primary and secondary action buttons",
  ActionTrigger: "Command button dispatching a state machine transition",
  PrevTrigger: "Control stepping backward through pages, slides, or months",
  NextTrigger: "Control stepping forward through pages, slides, or months",
  CancelTrigger: "Secondary dismiss control for destructive confirmations",
};

export async function loadComponentSource(componentId: string): Promise<string> {
  const key = `../ui/${componentId}/${componentId}.tsx`;
  const loader = rawComponentModules[key];
  if (!loader) {
    return `// Source module not found for "${componentId}"`;
  }
  return loader();
}

export function getComponentAnatomyRows(item: ComponentCatalogItem): ComponentAnatomyRow[] {
  return item.parts.map((part) => {
    const slotKey = part === item.name ? "root" : part.charAt(0).toLowerCase() + part.slice(1);
    const role =
      PART_ROLE_MAP[part] ??
      (part === item.name
        ? `Primary ${item.recipeType.toUpperCase()} component element`
        : `Styled ${part} slot bound to ${item.name} context`);
    const contract =
      item.recipeType === "cva"
        ? "Atomic Panda cva · NoInlineStyle<P>"
        : part === "Context" || part === "HiddenInput" || part === "HiddenSelect"
          ? "Renderless Ark UI primitive"
          : `Panda sva slot ("${slotKey}")`;
    return { part, slotKey, role, contract };
  });
}

export function getComponentA11yNotes(item: ComponentCatalogItem): string[] {
  const notes: string[] = [
    "Strict zero-inline-style contract enforced via NoInlineStyle<P> and Oxlint react/forbid-dom-props.",
    "Dual-theme WCAG AA contrast verified across Obsidian dark and Alabaster high-contrast light modes.",
    "Visible keyboard focus ring (:focus-visible) using the semantic accent.default token.",
  ];

  if (item.engine.startsWith("Ark UI")) {
    notes.unshift(
      `Powered by ${item.engine} (Zag.js state machine) with WAI-ARIA attributes, keyboard navigation, and focus management.`,
    );
  } else {
    notes.unshift(
      "Semantic HTML elements paired with Panda CSS v2 slot recipes and explicit ARIA landmarks where applicable.",
    );
  }

  return notes;
}

export function getAdjacentComponents(componentId: string): {
  prev: ComponentCatalogItem | null;
  next: ComponentCatalogItem | null;
} {
  const index = COMPONENT_REGISTRY.findIndex((entry) => entry.id === componentId);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? COMPONENT_REGISTRY[index - 1] : null,
    next: index < COMPONENT_REGISTRY.length - 1 ? COMPONENT_REGISTRY[index + 1] : null,
  };
}
