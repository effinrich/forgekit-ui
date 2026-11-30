import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import type { ReactNode } from 'react';
import type { CollectionItem } from '@ark-ui/react/collection';
import { Combobox as ArkCombobox, createListCollection } from '@ark-ui/react/combobox';
import { Highlight } from '@ark-ui/react/highlight';
import { cx, sva } from 'styled-system/css';
import { createSlotRecipeContext } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const comboboxRecipe = sva({
  slots: [
    'root',
    'label',
    'control',
    'input',
    'trigger',
    'clearTrigger',
    'positioner',
    'content',
    'itemGroup',
    'itemGroupLabel',
    'empty',
    'item',
    'itemText',
    'itemIndicator',
  ],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    control: { display: 'flex', alignItems: 'center', gap: '1', position: 'relative' },
    input: {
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
      _focusVisible: { outline: 'none', borderColor: 'accent.default' },
    },
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '9',
      px: '2.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.muted',
      cursor: 'pointer',
      _hover: { color: 'fg.default', borderColor: 'border.strong' },
    },
    clearTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '9',
      px: '2',
      fontSize: 'xs',
      color: 'fg.muted',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      cursor: 'pointer',
      _hover: { color: 'fg.strong' },
    },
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
      maxH: '260px',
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
    empty: {
      px: '3',
      py: '4',
      fontSize: 'xs',
      color: 'fg.muted',
      textAlign: 'center',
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
    },
    itemText: {
      fontWeight: '500',
      '& mark': {
        bg: 'accent.subtle',
        color: 'accent.hover',
        borderRadius: 'xs',
        px: '0.5',
      },
    },
    itemIndicator: { color: 'accent.default' },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(comboboxRecipe);

function SlotScope({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

const StyleProvider = withRootProvider(SlotScope);

export type ComboboxRootProps<T extends CollectionItem = CollectionItem> = NoInlineStyle<
  ArkCombobox.RootProps<T>
>;

function Root<T extends CollectionItem>({ className, ...props }: ComboboxRootProps<T>) {
  const classes = comboboxRecipe();
  return (
    <StyleProvider>
      <ArkCombobox.Root<T> className={cx(classes.root, className)} {...props} />
    </StyleProvider>
  );
}

const Label = withContext(ArkCombobox.Label, 'label');
const Control = withContext(ArkCombobox.Control, 'control');
const Input = withContext(ArkCombobox.Input, 'input');
const Trigger = withContext(ArkCombobox.Trigger, 'trigger');
const ClearTrigger = withContext(ArkCombobox.ClearTrigger, 'clearTrigger');
const Positioner = withContext(ArkCombobox.Positioner, 'positioner');
const Content = withContext(ArkCombobox.Content, 'content');
const ItemGroup = withContext(ArkCombobox.ItemGroup, 'itemGroup');
const ItemGroupLabel = withContext(ArkCombobox.ItemGroupLabel, 'itemGroupLabel');
const Empty = withContext(ArkCombobox.Empty, 'empty');
const Item = withContext(ArkCombobox.Item, 'item');
const ItemText = withContext(ArkCombobox.ItemText, 'itemText');
const ItemIndicator = withContext(ArkCombobox.ItemIndicator, 'itemIndicator');

export { createListCollection, Highlight };

export const Combobox = {
  Root,
  Label,
  Control,
  Input,
  Trigger,
  ClearTrigger,
  Positioner,
  Content,
  ItemGroup,
  ItemGroupLabel,
  Empty,
  Item,
  ItemText,
  ItemIndicator,
};
`})))()}n();export{t as default};