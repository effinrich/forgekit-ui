import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import type { ReactNode } from 'react';
import { type CollectionItem, createListCollection } from '@ark-ui/react/collection';
import { Listbox as ArkListbox } from '@ark-ui/react/listbox';
import { cx, sva } from 'styled-system/css';
import { createSlotRecipeContext } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const listboxRecipe = sva({
  slots: [
    'root',
    'label',
    'input',
    'content',
    'itemGroup',
    'itemGroupLabel',
    'item',
    'itemText',
    'itemIndicator',
    'empty',
    'valueText',
  ],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5',
      width: '100%',
    },
    label: {
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.default',
    },
    input: {
      h: '8',
      px: '2.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.canvas',
      color: 'fg.strong',
      fontSize: 'xs',
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '1px',
      },
    },
    content: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5',
      p: '1.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      maxH: '56',
      overflowY: 'auto',
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '1px',
      },
    },
    itemGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5',
      '&:not(:first-child)': {
        mt: '1.5',
        pt: '1.5',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border.subtle',
      },
    },
    itemGroupLabel: {
      px: '2.5',
      py: '1',
      fontFamily: 'mono',
      fontSize: '2xs',
      fontWeight: '600',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'fg.subtle',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '2',
      px: '2.5',
      py: '2',
      borderRadius: 'sm',
      fontSize: 'xs',
      color: 'fg.default',
      cursor: 'pointer',
      transitionProperty: 'background-color, color',
      transitionDuration: '120ms',
      '&[data-highlighted]': { bg: 'bg.subtle', color: 'fg.strong' },
      '&[data-state="checked"]': {
        bg: 'accent.subtle',
        color: 'accent.hover',
        fontWeight: '600',
      },
      _disabled: { opacity: '0.45', cursor: 'not-allowed' },
    },
    itemText: {
      flex: '1',
    },
    itemIndicator: {
      display: 'inline-flex',
      alignItems: 'center',
      color: 'accent.hover',
      '&[hidden]': { display: 'none' },
    },
    empty: {
      py: '4',
      textAlign: 'center',
      fontSize: 'xs',
      color: 'fg.subtle',
    },
    valueText: {
      fontSize: 'xs',
      color: 'fg.muted',
      fontFamily: 'mono',
    },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(listboxRecipe);

function SlotScope({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

const StyleProvider = withRootProvider(SlotScope);

export type ListboxRootProps<T extends CollectionItem = CollectionItem> = NoInlineStyle<
  ArkListbox.RootProps<T>
>;

function Root<T extends CollectionItem>({ className, ...props }: ListboxRootProps<T>) {
  const classes = listboxRecipe();
  return (
    <StyleProvider>
      <ArkListbox.Root<T> className={cx(classes.root, className)} {...props} />
    </StyleProvider>
  );
}

const Label = withContext(ArkListbox.Label, 'label');
const Input = withContext(ArkListbox.Input, 'input');
const Content = withContext(ArkListbox.Content, 'content');
const ItemGroup = withContext(ArkListbox.ItemGroup, 'itemGroup');
const ItemGroupLabel = withContext(ArkListbox.ItemGroupLabel, 'itemGroupLabel');
const Item = withContext(ArkListbox.Item, 'item');
const ItemText = withContext(ArkListbox.ItemText, 'itemText');
const ItemIndicator = withContext(ArkListbox.ItemIndicator, 'itemIndicator');
const Empty = withContext(ArkListbox.Empty, 'empty');
const ValueText = withContext(ArkListbox.ValueText, 'valueText');

export const Listbox = {
  Root,
  Label,
  Input,
  Content,
  ItemGroup,
  ItemGroupLabel,
  Item,
  ItemText,
  ItemIndicator,
  Empty,
  ValueText,
  Context: ArkListbox.Context,
};

export { createListCollection };
`})))()}n();export{t as default};