import { useState, type ReactNode } from "react";
import { Check, CheckCircle2, Compass, GripHorizontal, Sparkles, X } from "lucide-react";
import { css } from "styled-system/css";
import {
  Alert,
  AlertDialog,
  Banner,
  Button,
  CommandPalette,
  ContextMenu,
  Dialog,
  Drawer,
  FloatingPanel,
  HoverCard,
  Menu,
  Popover,
  Sheet,
  Toast,
  Toaster,
  Tooltip,
  Tour,
  createToaster,
  useTour,
  type TourStepDetails,
} from "../../ui";

const previewToaster = createToaster({ placement: "bottom-end", overlap: true, gap: 12 });

const rowWrap = css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2.5" });
const colStack = css({ display: "flex", flexDirection: "column", gap: "2", w: "full", maxW: "md" });
const outputStyle = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.muted" });
const hoverTitle = css({ fontSize: "xs", fontWeight: "600", color: "fg.strong" });
const hoverBody = css({ mt: "1", fontSize: "xs", color: "fg.muted" });
const iconSm = css({ h: "3.5", w: "3.5" });
const iconMd = css({ h: "4", w: "4" });

const paletteActions = [
  { id: "theme", label: "Toggle Obsidian / Light Theme", group: "Theme", shortcut: "T" },
  { id: "tokens", label: "Inspect Semantic Tokens", group: "Docs", shortcut: "G T" },
  { id: "mcp", label: "Open AI & MCP Hub", group: "AI", shortcut: "G M" },
];

const tourSteps: TourStepDetails[] = [
  {
    id: "welcome",
    type: "dialog",
    title: "ForgeKit Guided Tour",
    description: "Walk through 84 Ark UI v5 + Panda CSS v2 components with zero inline styles.",
    actions: [{ label: "Next", action: "next" }],
  },
  {
    id: "finish",
    type: "dialog",
    title: "Static CSS Layers",
    description: "Every recipe compiles cleanly to atomic CSS layers with dual-theme tokens.",
    actions: [
      { label: "Back", action: "prev" },
      { label: "Done", action: "dismiss" },
    ],
  },
];

function MenuPreview() {
  const [selected, setSelected] = useState("None");
  return (
    <div className={colStack}>
      <Menu.Root onSelect={(details) => setSelected(details.value)}>
        <Menu.Trigger>Run Command</Menu.Trigger>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="panda:css">Generate Panda CSS</Menu.Item>
            <Menu.Item value="generate:ai">Generate AI Artifacts</Menu.Item>
            <Menu.Separator />
            <Menu.Item value="mcp">Start ForgeKit MCP</Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
      <output className={outputStyle}>Selected: {selected}</output>
    </div>
  );
}

function CommandPalettePreview() {
  const [last, setLast] = useState("None");
  return (
    <div className={colStack}>
      <CommandPalette actions={paletteActions} onSelectAction={(a) => setLast(a.label)} />
      <output className={outputStyle}>Last command: {last}</output>
    </div>
  );
}

function ContextMenuPreview() {
  const [grid, setGrid] = useState(true);
  return (
    <div className={colStack}>
      <ContextMenu.Root>
        <ContextMenu.ContextTrigger>Right-click inside this box</ContextMenu.ContextTrigger>
        <ContextMenu.Positioner>
          <ContextMenu.Content>
            <ContextMenu.Item value="copy">
              <ContextMenu.ItemText>Copy Semantic Token</ContextMenu.ItemText>
            </ContextMenu.Item>
            <ContextMenu.Separator />
            <ContextMenu.CheckboxItem
              value="grid"
              checked={grid}
              onCheckedChange={(next) => setGrid(Boolean(next))}
            >
              <ContextMenu.ItemText>Show Hairline Grid</ContextMenu.ItemText>
              <ContextMenu.ItemIndicator>
                <Check className={iconSm} aria-hidden="true" />
              </ContextMenu.ItemIndicator>
            </ContextMenu.CheckboxItem>
          </ContextMenu.Content>
        </ContextMenu.Positioner>
      </ContextMenu.Root>
    </div>
  );
}

function TourPreview() {
  const tour = useTour({ steps: tourSteps });
  return (
    <div>
      <Button variant="solid" size="sm" onClick={() => tour.start()}>
        <Compass className={iconSm} aria-hidden="true" />
        <span>Start Guided Tour</span>
      </Button>
      <Tour.Root tour={tour}>
        <Tour.Backdrop />
        <Tour.Spotlight />
        <Tour.Positioner>
          <Tour.Content>
            <Tour.Arrow>
              <Tour.ArrowTip />
            </Tour.Arrow>
            <Tour.Title />
            <Tour.Description />
            <Tour.CloseTrigger aria-label="Close tour">
              <X className={iconSm} aria-hidden="true" />
            </Tour.CloseTrigger>
            <Tour.Control>
              <Tour.ProgressText />
              <Tour.Actions>
                {(actions) => (
                  <div className={rowWrap}>
                    {actions.map((action) => (
                      <Tour.ActionTrigger key={action.label} action={action} />
                    ))}
                  </div>
                )}
              </Tour.Actions>
            </Tour.Control>
          </Tour.Content>
        </Tour.Positioner>
      </Tour.Root>
    </div>
  );
}

export const OVERLAYS_PREVIEWS: Record<string, () => ReactNode> = {
  dialog: () => (
    <Dialog.Root>
      <Dialog.Trigger>Open Dialog</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>Preset Verification</Dialog.Title>
          <Dialog.Description>
            All 84 ForgeKit components compile cleanly under Panda CSS v2 without inline styles.
          </Dialog.Description>
          <Dialog.CloseTrigger aria-label="Close dialog">
            <X className={iconMd} aria-hidden="true" />
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  ),
  "alert-dialog": () => (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete Preset</AlertDialog.Trigger>
      <AlertDialog.Backdrop />
      <AlertDialog.Positioner>
        <AlertDialog.Content>
          <AlertDialog.Title>Delete custom theme preset?</AlertDialog.Title>
          <AlertDialog.Description>
            Outside clicks are locked until you confirm or cancel this destructive action.
          </AlertDialog.Description>
          <AlertDialog.Footer>
            <AlertDialog.CancelTrigger>Cancel</AlertDialog.CancelTrigger>
            <AlertDialog.ActionTrigger>Confirm Delete</AlertDialog.ActionTrigger>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog.Positioner>
    </AlertDialog.Root>
  ),
  drawer: () => (
    <div className={rowWrap}>
      {(["right", "left", "bottom"] as const).map((placement) => (
        <Drawer.Root key={placement} placement={placement} size="md">
          <Drawer.Trigger>Open {placement}</Drawer.Trigger>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content>
              <Drawer.Header>
                <Drawer.Title>Animated {placement} drawer</Drawer.Title>
                <Drawer.Description>
                  GPU-composited slide-in and slide-out motion with backdrop fade.
                </Drawer.Description>
              </Drawer.Header>
              <Drawer.Body>
                Placement and size controlled strictly via Panda sva variants.
              </Drawer.Body>
              <Drawer.CloseTrigger aria-label={`Close ${placement} drawer`}>
                <X className={iconMd} aria-hidden="true" />
              </Drawer.CloseTrigger>
            </Drawer.Content>
          </Drawer.Positioner>
        </Drawer.Root>
      ))}
    </div>
  ),
  "command-palette": () => <CommandPalettePreview />,
  popover: () => (
    <Popover.Root>
      <Popover.Trigger>Inspect Token</Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.Title>bg.panel</Popover.Title>
          <Popover.Description>
            Maps to obsidian.900 in Obsidian dark mode and alabaster.0 in Alabaster light mode.
          </Popover.Description>
          <Popover.CloseTrigger aria-label="Close popover">
            <X className={iconSm} aria-hidden="true" />
          </Popover.CloseTrigger>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  ),
  tooltip: () => (
    <Tooltip.Root openDelay={100}>
      <Tooltip.Trigger>Hover or focus for info</Tooltip.Trigger>
      <Tooltip.Positioner>
        <Tooltip.Content>Statically extracted via Panda CSS v2</Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  ),
  "hover-card": () => (
    <HoverCard.Root openDelay={120}>
      <HoverCard.Trigger asChild>
        <a href="#/docs/architecture">@ark-ui/react@5</a>
      </HoverCard.Trigger>
      <HoverCard.Positioner>
        <HoverCard.Content>
          <p className={hoverTitle}>Ark UI v5.40</p>
          <p className={hoverBody}>
            Headless Zag.js state machines with full keyboard and WAI-ARIA coverage.
          </p>
        </HoverCard.Content>
      </HoverCard.Positioner>
    </HoverCard.Root>
  ),
  menu: () => <MenuPreview />,
  "context-menu": () => <ContextMenuPreview />,
  toast: () => (
    <div>
      <Button
        variant="solid"
        size="sm"
        onClick={() =>
          previewToaster.create({
            title: "Recipe verified",
            description: "Zero inline styles detected across 84 ForgeKit components.",
            type: "success",
          })
        }
      >
        Dispatch Toast
      </Button>
      <Toaster toaster={previewToaster}>
        {(toast) => (
          <Toast.Root key={toast.id}>
            <Toast.Title>{toast.title}</Toast.Title>
            <Toast.Description>{toast.description}</Toast.Description>
            <Toast.CloseTrigger aria-label="Dismiss notification">
              <X className={iconSm} aria-hidden="true" />
            </Toast.CloseTrigger>
          </Toast.Root>
        )}
      </Toaster>
    </div>
  ),
  alert: () => (
    <div className={colStack}>
      <Alert.Root tone="success" role="alert">
        <Alert.Icon>
          <CheckCircle2 className={iconMd} aria-hidden="true" />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>Style lint clean</Alert.Title>
          <Alert.Description>Zero inline styles across all 84 components.</Alert.Description>
        </Alert.Content>
      </Alert.Root>
    </div>
  ),
  "floating-panel": () => (
    <FloatingPanel.Root defaultSize={{ width: 320, height: 170 }}>
      <FloatingPanel.Trigger>Launch Inspector</FloatingPanel.Trigger>
      <FloatingPanel.Positioner>
        <FloatingPanel.Content>
          <FloatingPanel.Header>
            <FloatingPanel.DragTrigger>
              <GripHorizontal className={iconSm} aria-hidden="true" />
              <FloatingPanel.Title>Token Inspector</FloatingPanel.Title>
            </FloatingPanel.DragTrigger>
            <FloatingPanel.Control>
              <FloatingPanel.CloseTrigger aria-label="Close floating inspector">
                <X className={iconSm} aria-hidden="true" />
              </FloatingPanel.CloseTrigger>
            </FloatingPanel.Control>
          </FloatingPanel.Header>
          <FloatingPanel.Body>
            Drag by the header bar or resize from the bottom-right corner.
          </FloatingPanel.Body>
          <FloatingPanel.ResizeTrigger axis="se" />
        </FloatingPanel.Content>
      </FloatingPanel.Positioner>
    </FloatingPanel.Root>
  ),
  banner: () => (
    <div className={colStack}>
      <Banner.Root tone="info" aria-label="ForgeKit release banner">
        <Banner.Icon>
          <Sparkles className={iconMd} aria-hidden="true" />
        </Banner.Icon>
        <Banner.Content>
          <Banner.Title>ForgeKit UI v1.3</Banner.Title>
          <Banner.Description>
            84 Ark UI v5 + Panda CSS v2 components + MCP server.
          </Banner.Description>
        </Banner.Content>
      </Banner.Root>
    </div>
  ),
  tour: () => <TourPreview />,
  sheet: () => (
    <Sheet.Root>
      <Sheet.Trigger>Open Action Sheet</Sheet.Trigger>
      <Sheet.Backdrop />
      <Sheet.Positioner>
        <Sheet.Content>
          <Sheet.Handle />
          <Sheet.Header>
            <Sheet.Title>Export Preset Bundle</Sheet.Title>
            <Sheet.Description>
              Choose your target format for ForgeKit semantic design tokens.
            </Sheet.Description>
          </Sheet.Header>
          <Sheet.Body>
            Includes Obsidian dark, Alabaster light, keyframes, and all 84 slot recipes.
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.CloseTrigger aria-label="Close action sheet">
              <X className={iconMd} aria-hidden="true" />
            </Sheet.CloseTrigger>
            <Button variant="solid" size="sm">
              Download Bundle
            </Button>
          </Sheet.Footer>
        </Sheet.Content>
      </Sheet.Positioner>
    </Sheet.Root>
  ),
};
