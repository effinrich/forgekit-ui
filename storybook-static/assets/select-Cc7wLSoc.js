import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import type { ReactNode } from 'react';
import type { CollectionItem } from '@ark-ui/react/collection';
import { Select as ArkSelect, createListCollection } from '@ark-ui/react/select';
import { cx, sva } from 'styled-system/css';
import { createSlotRecipeContext } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const selectRecipe = sva({
  slots: [
    'root',
    'label',
    'control',
    'trigger',
    'valueText',
    'clearTrigger',
    'indicator',
    'positioner',
    'content',
    'itemGroup',
    'itemGroupLabel',
    'item',
    'itemText',
    'itemIndicator',
  ],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    control: { position: 'relative', display: 'flex', alignItems: 'center', gap: '1.5' },
    trigger: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: '1',
      width: '100%',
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
    valueText: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    clearTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      px: '2',
      h: '8',
      fontSize: 'xs',
      color: 'fg.muted',
      bg: 'transparent',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      cursor: 'pointer',
      _hover: { color: 'fg.strong', borderColor: 'border.strong' },
    },
    indicator: { color: 'fg.muted', display: 'inline-flex', alignItems: 'center' },
    positioner: { zIndex: 50 },
    content: {
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      boxShadow: 'elevated',
      p: '1',
      minW: 'var(--reference-width)',
      maxH: 'var(--available-height)',
      overflowY: 'auto',
      '&[hidden], &[data-state="closed"]': { display: 'none' },
    },
    itemGroup: {
      py: '1',
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.default',
      _last: { borderBottomWidth: '0' },
    },
    itemGroupLabel: {
      px: '2.5',
      py: '1',
      fontFamily: 'mono',
      fontSize: '2xs',
      fontWeight: '600',
      color: 'fg.muted',
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      px: '2.5',
      py: '1.5',
      borderRadius: 'sm',
      fontSize: 'xs',
      color: 'fg.default',
      cursor: 'pointer',
      '&[data-highlighted]': { bg: 'bg.subtle', color: 'accent.hover' },
      '&[data-disabled]': { opacity: '0.45', cursor: 'not-allowed' },
    },
    itemText: { fontWeight: '500' },
    itemIndicator: { color: 'accent.default' },
  },
  variants: {
    size: {
      sm: { trigger: { h: '8', px: '2.5', fontSize: 'xs' } },
      md: { trigger: { h: '9', px: '3', fontSize: 'sm' } },
      lg: { trigger: { h: '10', px: '3.5', fontSize: 'sm' } },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(selectRecipe);

function SlotScope({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

const StyleProvider = withRootProvider(SlotScope);

export type SelectRootProps<T extends CollectionItem = CollectionItem> = NoInlineStyle<
  ArkSelect.RootProps<T>
> & {
  size?: 'sm' | 'md' | 'lg';
};

function Root<T extends CollectionItem>({ className, size, ...props }: SelectRootProps<T>) {
  const classes = selectRecipe({ size });
  return (
    <StyleProvider size={size}>
      <ArkSelect.Root<T> className={cx(classes.root, className)} {...props} />
    </StyleProvider>
  );
}

const Label = withContext(ArkSelect.Label, 'label');
const Control = withContext(ArkSelect.Control, 'control');
const Trigger = withContext(ArkSelect.Trigger, 'trigger');
const ValueText = withContext(ArkSelect.ValueText, 'valueText');
const ClearTrigger = withContext(ArkSelect.ClearTrigger, 'clearTrigger');
const Indicator = withContext(ArkSelect.Indicator, 'indicator');
const Positioner = withContext(ArkSelect.Positioner, 'positioner');
const Content = withContext(ArkSelect.Content, 'content');
const ItemGroup = withContext(ArkSelect.ItemGroup, 'itemGroup');
const ItemGroupLabel = withContext(ArkSelect.ItemGroupLabel, 'itemGroupLabel');
const Item = withContext(ArkSelect.Item, 'item');
const ItemText = withContext(ArkSelect.ItemText, 'itemText');
const ItemIndicator = withContext(ArkSelect.ItemIndicator, 'itemIndicator');

export { createListCollection };

export const Select = {
  Root,
  Label,
  Control,
  Trigger,
  ValueText,
  ClearTrigger,
  Indicator,
  Positioner,
  Content,
  ItemGroup,
  ItemGroupLabel,
  Item,
  ItemText,
  ItemIndicator,
  HiddenSelect: ArkSelect.HiddenSelect,
};
`})))()}n();export{t as default};