import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { useMemo, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { Highlight } from '@ark-ui/react/highlight';
import { Listbox as ArkListbox, createListCollection } from '@ark-ui/react/listbox';
import { Popover as ArkPopover } from '@ark-ui/react/popover';
import { css, sva } from 'styled-system/css';

export interface SearchSelectOption {
  label: string;
  value: string;
  group?: string;
  description?: string;
}

export const searchSelectRecipe = sva({
  slots: [
    'root',
    'label',
    'trigger',
    'triggerValue',
    'positioner',
    'content',
    'searchRow',
    'searchInput',
    'list',
    'item',
    'itemMeta',
    'itemLabel',
    'itemDesc',
    'empty',
    'footer',
  ],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    trigger: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '2',
      width: '100%',
      h: '9',
      px: '3',
      fontSize: 'sm',
      color: 'fg.default',
      bg: 'bg.canvas',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      cursor: 'pointer',
      transition: 'border-color 140ms ease',
      _hover: { borderColor: 'border.strong' },
      _focusVisible: { outline: '2px solid', outlineColor: 'accent.default', outlineOffset: '2px' },
    },
    triggerValue: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
    positioner: { zIndex: 55 },
    content: {
      width: 'var(--reference-width)',
      minW: '240px',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      boxShadow: 'elevated',
      overflow: 'hidden',
      '&[hidden], &[data-state="closed"]': { display: 'none' },
    },
    searchRow: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.default',
      px: '2.5',
      bg: 'bg.canvas',
    },
    searchInput: {
      width: '100%',
      h: '9',
      pl: '6',
      pr: '6',
      fontSize: 'xs',
      color: 'fg.default',
      bg: 'transparent',
      border: 'none',
      _focusVisible: { outline: 'none' },
      _placeholder: { color: 'fg.subtle' },
    },
    list: {
      maxH: '220px',
      overflowY: 'auto',
      p: '1',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '2',
      px: '2.5',
      py: '2',
      borderRadius: 'sm',
      cursor: 'pointer',
      color: 'fg.default',
      '&[data-highlighted]': { bg: 'bg.subtle', color: 'accent.hover' },
      '&[data-state="checked"]': { bg: 'accent.subtle' },
    },
    itemMeta: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5',
      minW: '0',
    },
    itemLabel: {
      fontSize: 'xs',
      fontWeight: '500',
      '& mark': {
        bg: 'accent.subtle',
        color: 'accent.hover',
        borderRadius: 'xs',
        px: '0.5',
      },
    },
    itemDesc: {
      fontSize: '2xs',
      color: 'fg.muted',
    },
    empty: {
      px: '3',
      py: '5',
      fontSize: 'xs',
      color: 'fg.muted',
      textAlign: 'center',
    },
    footer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      px: '2.5',
      py: '1.5',
      borderTopWidth: '1px',
      borderTopStyle: 'solid',
      borderTopColor: 'border.default',
      bg: 'bg.subtle',
      fontSize: '2xs',
      color: 'fg.muted',
    },
  },
});

const searchIconCss = css({
  position: 'absolute',
  left: '2.5',
  h: '3.5',
  w: '3.5',
  color: 'fg.muted',
  pointerEvents: 'none',
});

const clearSearchBtnCss = css({
  position: 'absolute',
  right: '2',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  h: '5',
  w: '5',
  borderRadius: 'xs',
  color: 'fg.muted',
  bg: 'transparent',
  border: 'none',
  cursor: 'pointer',
  _hover: { color: 'fg.strong', bg: 'bg.subtle' },
});

const clearSelectionBtnCss = css({
  fontSize: '2xs',
  fontWeight: '600',
  color: 'accent.hover',
  bg: 'transparent',
  border: 'none',
  cursor: 'pointer',
  _hover: { textDecoration: 'underline' },
});

const iconSm = css({ h: '3.5', w: '3.5', flexShrink: 0 });
const iconMuted = css({ h: '4', w: '4', color: 'fg.muted', flexShrink: 0 });
const iconAccent = css({ h: '3.5', w: '3.5', color: 'accent.default', flexShrink: 0 });
const placeholderTextCss = css({ color: 'fg.subtle' });

export interface SearchSelectProps {
  label: string;
  options: SearchSelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string | undefined) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
}

export function SearchSelect({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select an option...',
  searchPlaceholder = 'Search options...',
  emptyText = 'No matching options found.',
}: SearchSelectProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selectedValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === selectedValue);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.description && opt.description.toLowerCase().includes(q))
    );
  }, [options, query]);

  const collection = useMemo(() => createListCollection({ items: filtered }), [filtered]);
  const classes = searchSelectRecipe();

  const handleSelect = (nextValue: string | undefined) => {
    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
    setOpen(false);
    setQuery('');
  };

  return (
    <div className={classes.root}>
      <span className={classes.label}>{label}</span>
      <ArkPopover.Root
        open={open}
        onOpenChange={(details) => {
          setOpen(details.open);
          if (!details.open) setQuery('');
        }}
        positioning={{ sameWidth: true }}
      >
        <ArkPopover.Trigger aria-label={label} className={classes.trigger}>
          <span className={classes.triggerValue}>
            {selectedOption ? (
              selectedOption.label
            ) : (
              <span className={placeholderTextCss}>{placeholder}</span>
            )}
          </span>
          <ChevronDown className={iconMuted} aria-hidden="true" />
        </ArkPopover.Trigger>
        <ArkPopover.Positioner className={classes.positioner}>
          <ArkPopover.Content className={classes.content}>
            <div className={classes.searchRow}>
              <Search className={searchIconCss} aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className={classes.searchInput}
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className={clearSearchBtnCss}
                >
                  <X className={iconSm} aria-hidden="true" />
                </button>
              )}
            </div>

            {filtered.length > 0 ? (
              <ArkListbox.Root
                collection={collection}
                value={selectedValue ? [selectedValue] : []}
                onValueChange={(details) => handleSelect(details.value[0])}
              >
                <ArkListbox.Content className={classes.list}>
                  {filtered.map((item) => (
                    <ArkListbox.Item key={item.value} item={item} className={classes.item}>
                      <div className={classes.itemMeta}>
                        <ArkListbox.ItemText className={classes.itemLabel}>
                          <Highlight query={query} text={item.label} ignoreCase />
                        </ArkListbox.ItemText>
                        {item.description && (
                          <span className={classes.itemDesc}>{item.description}</span>
                        )}
                      </div>
                      <ArkListbox.ItemIndicator>
                        <Check className={iconAccent} aria-hidden="true" />
                      </ArkListbox.ItemIndicator>
                    </ArkListbox.Item>
                  ))}
                </ArkListbox.Content>
              </ArkListbox.Root>
            ) : (
              <div className={classes.empty}>{emptyText}</div>
            )}

            <div className={classes.footer}>
              <span>
                {filtered.length} of {options.length}
              </span>
              {selectedValue && (
                <button
                  type="button"
                  onClick={() => handleSelect(undefined)}
                  className={clearSelectionBtnCss}
                >
                  Clear
                </button>
              )}
            </div>
          </ArkPopover.Content>
        </ArkPopover.Positioner>
      </ArkPopover.Root>
    </div>
  );
}
`})))()}n();export{t as default};