import { useState } from 'react';
import { Check, CheckCircle2, Compass, GripHorizontal, Sparkles, X } from 'lucide-react';
import { css } from 'styled-system/css';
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
} from '../../../../shared/ui';

const catalogToaster = createToaster({
  placement: 'bottom-end',
  overlap: true,
  gap: 12,
});

const commandActions = [
  { id: 'theme', label: 'Toggle Obsidian / Light Theme', group: 'Theme', shortcut: 'T' },
  { id: 'tokens', label: 'Inspect Semantic Tokens', group: 'Studio', shortcut: 'G T' },
  { id: 'cssgen', label: 'Extract Static Panda CSS', group: 'CLI', shortcut: '⌘B' },
];

const gridStyles = css({
  display: 'grid',
  gridTemplateColumns: {
    base: '1fr',
    md: 'repeat(2, minmax(0, 1fr))',
    lg: 'repeat(3, minmax(0, 1fr))',
  },
  gap: '4',
});

const tileStyles = css({
  borderRadius: 'md',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'border.default',
  bg: 'bg.panel',
  p: '4',
});

const tileHeaderStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  mb: '3',
});

const tileTitleStyles = css({
  fontFamily: 'display',
  fontSize: 'xs',
  fontWeight: '600',
  color: 'fg.strong',
});

const tileMetaStyles = css({
  fontFamily: 'mono',
  fontSize: '2xs',
  color: 'fg.muted',
});

const stackStyles = css({ display: 'flex', flexDirection: 'column', gap: '2' });
const rowWrapStyles = css({ display: 'flex', flexWrap: 'wrap', gap: '2' });
const hoverTitleStyles = css({ fontSize: 'xs', fontWeight: '600', color: 'fg.strong' });
const hoverCopyStyles = css({ mt: '1', fontSize: 'xs', color: 'fg.muted' });
const outputStyles = css({
  display: 'block',
  fontFamily: 'mono',
  fontSize: '2xs',
  color: 'fg.muted',
});
const iconSmStyles = css({ h: '3.5', w: '3.5' });
const iconMdStyles = css({ h: '4', w: '4' });

const tourSteps: TourStepDetails[] = [
  {
    id: 'step-welcome',
    type: 'dialog',
    title: 'ForgeKit UI Tour',
    description: 'Explore 84 pure Ark UI v5 + Panda CSS v2 components with zero inline styles.',
    actions: [{ label: 'Next', action: 'next' }],
  },
  {
    id: 'step-finish',
    type: 'dialog',
    title: 'Static CSS Extraction',
    description: 'Every recipe compiles into atomic Panda layers verified by Oxlint and Chromium.',
    actions: [
      { label: 'Back', action: 'prev' },
      { label: 'Done', action: 'dismiss' },
    ],
  },
];

export function OverlaysShowcase() {
  const [lastAction, setLastAction] = useState('None');
  const [lastCommand, setLastCommand] = useState('None');
  const [gridVisible, setGridVisible] = useState(true);
  const tour = useTour({ steps: tourSteps });

  return (
    <div className={gridStyles}>
      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Animated Drawer</h3>
          <span className={tileMetaStyles}>Slide Keyframes</span>
        </div>
        <div className={rowWrapStyles}>
          {(['right', 'left', 'bottom'] as const).map((placement) => (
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
                    Zero inline styles; placement and size controlled strictly via Panda sva
                    variants.
                  </Drawer.Body>
                  <Drawer.CloseTrigger aria-label={`Close ${placement} drawer`}>
                    <X className={iconMdStyles} aria-hidden="true" />
                  </Drawer.CloseTrigger>
                </Drawer.Content>
              </Drawer.Positioner>
            </Drawer.Root>
          ))}
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>CommandPalette (⌘K)</h3>
          <span className={tileMetaStyles}>Dialog + Listbox</span>
        </div>
        <div className={stackStyles}>
          <CommandPalette
            actions={commandActions}
            onSelectAction={(action) => setLastCommand(action.label)}
          />
          <output className={outputStyles}>Last command: {lastCommand}</output>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>AlertDialog</h3>
          <span className={tileMetaStyles}>role=&quot;alertdialog&quot;</span>
        </div>
        <AlertDialog.Root>
          <AlertDialog.Trigger>Delete Preset</AlertDialog.Trigger>
          <AlertDialog.Backdrop />
          <AlertDialog.Positioner>
            <AlertDialog.Content>
              <AlertDialog.Title>Delete custom token preset?</AlertDialog.Title>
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>ContextMenu</h3>
          <span className={tileMetaStyles}>Ark Menu</span>
        </div>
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
                checked={gridVisible}
                onCheckedChange={(next) => setGridVisible(Boolean(next))}
              >
                <ContextMenu.ItemText>Show Hairline Grid</ContextMenu.ItemText>
                <ContextMenu.ItemIndicator>
                  <Check className={iconSmStyles} aria-hidden="true" />
                </ContextMenu.ItemIndicator>
              </ContextMenu.CheckboxItem>
            </ContextMenu.Content>
          </ContextMenu.Positioner>
        </ContextMenu.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Dialog</h3>
          <span className={tileMetaStyles}>Ark Dialog</span>
        </div>
        <Dialog.Root>
          <Dialog.Trigger>Open Dialog</Dialog.Trigger>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Title>Preset Verification</Dialog.Title>
              <Dialog.Description>
                All 84 primitives compile cleanly under Panda CSS v2 without inline style props.
              </Dialog.Description>
              <Dialog.CloseTrigger aria-label="Close dialog">
                <X className={iconMdStyles} aria-hidden="true" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Dialog.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Popover &amp; Tooltip</h3>
          <span className={tileMetaStyles}>Ark Floating</span>
        </div>
        <div className={rowWrapStyles}>
          <Popover.Root>
            <Popover.Trigger>Inspect Token</Popover.Trigger>
            <Popover.Positioner>
              <Popover.Content>
                <Popover.Title>bg.panel</Popover.Title>
                <Popover.Description>
                  Maps to obsidian.900 in Obsidian dark mode and alabaster.0 in high-contrast light
                  mode.
                </Popover.Description>
                <Popover.CloseTrigger aria-label="Close popover">
                  <X className={iconSmStyles} aria-hidden="true" />
                </Popover.CloseTrigger>
              </Popover.Content>
            </Popover.Positioner>
          </Popover.Root>

          <Tooltip.Root openDelay={120}>
            <Tooltip.Trigger>Hover for info</Tooltip.Trigger>
            <Tooltip.Positioner>
              <Tooltip.Content>Statically extracted via Panda CSS v2</Tooltip.Content>
            </Tooltip.Positioner>
          </Tooltip.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>HoverCard &amp; Menu</h3>
          <span className={tileMetaStyles}>Ark UI</span>
        </div>
        <div className={stackStyles}>
          <div className={rowWrapStyles}>
            <HoverCard.Root openDelay={120}>
              <HoverCard.Trigger asChild>
                <a href="#ark-preview">@ark-ui/react@5</a>
              </HoverCard.Trigger>
              <HoverCard.Positioner>
                <HoverCard.Content>
                  <p className={hoverTitleStyles}>Ark UI v5.40</p>
                  <p className={hoverCopyStyles}>
                    Unstyled Zag.js state machines with strict keyboard and ARIA coverage.
                  </p>
                </HoverCard.Content>
              </HoverCard.Positioner>
            </HoverCard.Root>

            <Menu.Root onSelect={(details) => setLastAction(details.value)}>
              <Menu.Trigger>Run Command</Menu.Trigger>
              <Menu.Positioner>
                <Menu.Content>
                  <Menu.Item value="panda:css">Generate Panda CSS</Menu.Item>
                  <Menu.Item value="oxlint">Run Oxlint</Menu.Item>
                  <Menu.Separator />
                  <Menu.Item value="storybook">Build Storybook</Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Menu.Root>
          </div>
          <output className={outputStyles}>Selected: {lastAction}</output>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Toast</h3>
          <span className={tileMetaStyles}>Ark Toast</span>
        </div>
        <Button
          variant="solid"
          size="sm"
          onClick={() =>
            catalogToaster.create({
              title: 'Recipe verified',
              description: 'Zero inline styles detected across 84 components.',
              type: 'success',
            })
          }
        >
          Dispatch Toast
        </Button>
        <Toaster toaster={catalogToaster}>
          {(toast) => (
            <Toast.Root key={toast.id}>
              <Toast.Title>{toast.title}</Toast.Title>
              <Toast.Description>{toast.description}</Toast.Description>
              <Toast.CloseTrigger aria-label="Dismiss notification">
                <X className={iconSmStyles} aria-hidden="true" />
              </Toast.CloseTrigger>
            </Toast.Root>
          )}
        </Toaster>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Alert</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <Alert.Root tone="success" role="alert">
          <Alert.Icon>
            <CheckCircle2 className={iconMdStyles} aria-hidden="true" />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Title>Style lint clean</Alert.Title>
            <Alert.Description>No inline styles in shared UI.</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>FloatingPanel</h3>
          <span className={tileMetaStyles}>Ark FloatingPanel</span>
        </div>
        <FloatingPanel.Root defaultSize={{ width: 320, height: 170 }}>
          <FloatingPanel.Trigger>Launch Inspector</FloatingPanel.Trigger>
          <FloatingPanel.Positioner>
            <FloatingPanel.Content>
              <FloatingPanel.Header>
                <FloatingPanel.DragTrigger>
                  <GripHorizontal className={iconSmStyles} aria-hidden="true" />
                  <FloatingPanel.Title>Token Inspector</FloatingPanel.Title>
                </FloatingPanel.DragTrigger>
                <FloatingPanel.Control>
                  <FloatingPanel.CloseTrigger aria-label="Close floating inspector">
                    <X className={iconSmStyles} aria-hidden="true" />
                  </FloatingPanel.CloseTrigger>
                </FloatingPanel.Control>
              </FloatingPanel.Header>
              <FloatingPanel.Body>
                Drag by the header bar or resize from edges while inspecting live components.
              </FloatingPanel.Body>
              <FloatingPanel.ResizeTrigger axis="se" />
            </FloatingPanel.Content>
          </FloatingPanel.Positioner>
        </FloatingPanel.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Banner</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <Banner.Root tone="info" aria-label="Tier 3 announcement">
          <Banner.Icon>
            <Sparkles className={iconMdStyles} aria-hidden="true" />
          </Banner.Icon>
          <Banner.Content>
            <Banner.Title>Tier 3 Complete</Banner.Title>
            <Banner.Description>84 pure Ark UI + Panda CSS v2 components.</Banner.Description>
          </Banner.Content>
        </Banner.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Tour</h3>
          <span className={tileMetaStyles}>Ark Tour</span>
        </div>
        <div className={rowWrapStyles}>
          <Button variant="solid" size="sm" onClick={() => tour.start()}>
            <Compass className={iconSmStyles} aria-hidden="true" />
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
                  <X className={iconSmStyles} aria-hidden="true" />
                </Tour.CloseTrigger>
                <Tour.Control>
                  <Tour.ProgressText />
                  <Tour.Actions>
                    {(actions) => (
                      <div className={rowWrapStyles}>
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Sheet</h3>
          <span className={tileMetaStyles}>Ark Dialog Bottom Sheet</span>
        </div>
        <Sheet.Root>
          <Sheet.Trigger>Open Action Sheet</Sheet.Trigger>
          <Sheet.Backdrop />
          <Sheet.Positioner>
            <Sheet.Content>
              <Sheet.Handle />
              <Sheet.Header>
                <Sheet.Title>Export Preset Bundle</Sheet.Title>
                <Sheet.Description>
                  Select the target format for your Panda CSS v2 design tokens.
                </Sheet.Description>
              </Sheet.Header>
              <Sheet.Body>
                Includes semantic dark/light tokens, keyframes, and all 84 Ark UI slot recipes.
              </Sheet.Body>
              <Sheet.Footer>
                <Sheet.CloseTrigger aria-label="Close action sheet">
                  <X className={iconMdStyles} aria-hidden="true" />
                </Sheet.CloseTrigger>
                <Button variant="solid" size="sm">
                  Download Bundle
                </Button>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet.Positioner>
        </Sheet.Root>
      </section>
    </div>
  );
}
