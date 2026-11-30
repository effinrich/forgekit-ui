import type { Preview } from "@storybook/react-vite";
import "../src/index.css";

type ForgeKitTheme = "obsidian" | "light";

function applyStorybookTheme(theme: ForgeKitTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "obsidian");
  root.classList.toggle("light", theme === "light");
}

if (typeof document !== "undefined" && !document.documentElement.dataset.theme) {
  applyStorybookTheme("obsidian");
}

let lastAppliedGlobalTheme: ForgeKitTheme | undefined;

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "ForgeKit UI semantic theme mode (Obsidian Dark / Alabaster Light)",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "obsidian", title: "Obsidian Dark" },
          { value: "light", title: "Alabaster Light" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "obsidian",
  },
  decorators: [
    (Story, context) => {
      const requested = context.globals.theme === "light" ? "light" : "obsidian";
      if (requested !== lastAppliedGlobalTheme) {
        applyStorybookTheme(requested);
        lastAppliedGlobalTheme = requested;
      }
      return Story();
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "padded",
  },
};

export default preview;
