import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { useMemo, useState } from 'react';
import { Command, Search } from 'lucide-react';
import { Dialog as ArkDialog } from '@ark-ui/react/dialog';
import { Highlight } from '@ark-ui/react/highlight';
import { Listbox as ArkListbox, createListCollection } from '@ark-ui/react/listbox';
import { css, sva } from 'styled-system/css';
import { Kbd } from '../kbd/kbd';

export interface CommandPaletteAction {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
}

export const commandPaletteRecipe = sva({
  slots: [
    'trigger',
    'backdrop',
    'positioner',
    'content',
    'searchRow',
    'searchInput',
    'list',
    'item',
    'itemLabel',
    'itemGroup',
    'empty',
  ],
  base: {
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2.5',
      px: '3',
      py: '1.5',
      fontSize: 'xs',
      fontWeight: '500',
      borderRadius: 'md',
      bg: 'bg.panel',
      color: 'fg.muted',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      cursor: 'pointer',
      _hover: { borderColor: 'border.strong', color: 'fg.default' },
    },
    backdrop: {
      position: 'fixed',
      inset: '0',
      bg: 'bg.backdrop',
      zIndex: 60,
      '&[data-state="open"]': { animation: 'overlayFadeIn 160ms ease-out' },
      '&[data-state="closed"]': { animation: 'overlayFadeOut 130ms ease-in forwards' },
      '&[hidden]': { display: 'none' },
    },
    positioner: {
      position: 'fixed',
      inset: '0',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      pt: '20',
      px: '4',
      zIndex: 61,
      pointerEvents: 'none',
      '&[hidden]': { display: 'none' },
    },
    content: {
      pointerEvents: 'auto',
      width: '100%',
      maxW: 'lg',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      boxShadow: 'elevated',
      overflow: 'hidden',
      '&[data-state="open"]': {
        animation: 'dialogPopIn 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      },
      '&[data-state="closed"]': {
        animation: 'dialogPopOut 130ms cubic-bezier(0.4, 0, 1, 1) forwards',
      },
      '&[hidden]': { display: 'none' },
    },
    searchRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '2.5',
      px: '3.5',
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.default',
      bg: 'bg.canvas',
    },
    searchInput: {
      flex: '1',
      h: '12',
      fontSize: 'sm',
      color: 'fg.default',
      bg: 'transparent',
      border: 'none',
      _focusVisible: { outline: 'none' },
      _placeholder: { color: 'fg.subtle' },
    },
    list: {
      maxH: '300px',
      overflowY: 'auto',
      p: '2',
      display: 'flex',
      flexDirection: 'column',
      gap: '1',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      px: '3',
      py: '2',
      borderRadius: 'sm',
      fontSize: 'xs',
      color: 'fg.default',
      cursor: 'pointer',
      '&[data-highlighted]': { bg: 'bg.subtle', color: 'accent.hover' },
    },
    itemLabel: {
      fontWeight: '500',
      '& mark': {
        bg: 'accent.subtle',
        color: 'accent.hover',
        borderRadius: 'xs',
        px: '0.5',
      },
    },
    itemGroup: {
      fontFamily: 'mono',
      fontSize: '2xs',
      color: 'fg.muted',
      mr: '2',
    },
    empty: {
      py: '8',
      textAlign: 'center',
      fontSize: 'xs',
      color: 'fg.muted',
    },
  },
});

const iconSm = css({ h: '3.5', w: '3.5', color: 'fg.muted', flexShrink: 0 });
const iconMd = css({ h: '4', w: '4', color: 'fg.muted', flexShrink: 0 });
const rightRow = css({ display: 'flex', alignItems: 'center', gap: '2' });

export interface CommandPaletteProps {
  actions: CommandPaletteAction[];
  onSelectAction: (action: CommandPaletteAction) => void;
  triggerLabel?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CommandPalette({
  actions,
  onSelectAction,
  triggerLabel = 'Command Palette',
  open: controlledOpen,
  onOpenChange,
}: CommandPaletteProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [query, setQuery] = useState('');

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const setOpen = (nextOpen: boolean) => {
    if (!isControlled) {
      setUncontrolledOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (action) => action.label.toLowerCase().includes(q) || action.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const collection = useMemo(
    () =>
      createListCollection({
        items: filtered,
        itemToString: (item) => item.label,
        itemToValue: (item) => item.id,
      }),
    [filtered]
  );

  const classes = commandPaletteRecipe();

  return (
    <ArkDialog.Root
      open={open}
      onOpenChange={(details) => {
        setOpen(details.open);
        if (!details.open) setQuery('');
      }}
    >
      <ArkDialog.Trigger className={classes.trigger}>
        <Command className={iconSm} aria-hidden="true" />
        <span>{triggerLabel}</span>
        <Kbd>⌘K</Kbd>
      </ArkDialog.Trigger>
      <ArkDialog.Backdrop className={classes.backdrop} />
      <ArkDialog.Positioner className={classes.positioner}>
        <ArkDialog.Content aria-label={triggerLabel} className={classes.content}>
          <div className={classes.searchRow}>
            <Search className={iconMd} aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Type a command or search..."
              aria-label="Search commands"
              className={classes.searchInput}
            />
            <Kbd>Esc</Kbd>
          </div>

          {filtered.length > 0 ? (
            <ArkListbox.Root
              collection={collection}
              onValueChange={(details) => {
                const picked = filtered.find((item) => item.id === details.value[0]);
                if (picked) {
                  onSelectAction(picked);
                  setOpen(false);
                  setQuery('');
                }
              }}
            >
              <ArkListbox.Content className={classes.list}>
                {filtered.map((action) => (
                  <ArkListbox.Item key={action.id} item={action} className={classes.item}>
                    <ArkListbox.ItemText className={classes.itemLabel}>
                      <Highlight query={query} text={action.label} ignoreCase />
                    </ArkListbox.ItemText>
                    <span className={rightRow}>
                      <span className={classes.itemGroup}>{action.group}</span>
                      {action.shortcut && <Kbd>{action.shortcut}</Kbd>}
                    </span>
                  </ArkListbox.Item>
                ))}
              </ArkListbox.Content>
            </ArkListbox.Root>
          ) : (
            <div className={classes.empty}>No commands found for &ldquo;{query}&rdquo;.</div>
          )}
        </ArkDialog.Content>
      </ArkDialog.Positioner>
    </ArkDialog.Root>
  );
}
`})))()}n();export{t as default};