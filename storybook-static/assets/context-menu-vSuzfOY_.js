import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Menu as ArkMenu } from '@ark-ui/react/menu';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const contextMenuRecipe = sva({
  slots: [
    'contextTrigger',
    'positioner',
    'content',
    'itemGroup',
    'itemGroupLabel',
    'item',
    'checkboxItem',
    'radioItem',
    'itemIndicator',
    'itemText',
    'separator',
  ],
  base: {
    contextTrigger: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minH: '20',
      px: '4',
      py: '4',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'dashed',
      borderColor: 'border.strong',
      bg: 'bg.canvas',
      color: 'fg.muted',
      fontSize: 'xs',
      userSelect: 'none',
      cursor: 'context-menu',
    },
    positioner: { zIndex: 55 },
    content: {
      minW: '200px',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      boxShadow: 'elevated',
      p: '1',
      '&[hidden], &[data-state="closed"]': { display: 'none' },
    },
    itemGroup: { py: '0.5' },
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
      gap: '2',
      px: '2.5',
      py: '1.5',
      borderRadius: 'sm',
      fontSize: 'xs',
      color: 'fg.default',
      cursor: 'pointer',
      '&[data-highlighted]': { bg: 'bg.subtle', color: 'accent.hover' },
    },
    checkboxItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '2',
      px: '2.5',
      py: '1.5',
      borderRadius: 'sm',
      fontSize: 'xs',
      color: 'fg.default',
      cursor: 'pointer',
      '&[data-highlighted]': { bg: 'bg.subtle', color: 'accent.hover' },
    },
    radioItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '2',
      px: '2.5',
      py: '1.5',
      borderRadius: 'sm',
      fontSize: 'xs',
      color: 'fg.default',
      cursor: 'pointer',
      '&[data-highlighted]': { bg: 'bg.subtle', color: 'accent.hover' },
    },
    itemIndicator: {
      color: 'accent.default',
      display: 'inline-flex',
      alignItems: 'center',
    },
    itemText: { fontWeight: '500' },
    separator: {
      my: '1',
      borderColor: 'border.default',
    },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(contextMenuRecipe);

const Root = withRootProvider(ArkMenu.Root);
const ContextTrigger = withContext(ArkMenu.ContextTrigger, 'contextTrigger');
const Positioner = withContext(ArkMenu.Positioner, 'positioner');
const Content = withContext(ArkMenu.Content, 'content');
const ItemGroup = withContext(ArkMenu.ItemGroup, 'itemGroup');
const ItemGroupLabel = withContext(ArkMenu.ItemGroupLabel, 'itemGroupLabel');
const Item = withContext(ArkMenu.Item, 'item');
const CheckboxItem = withContext(ArkMenu.CheckboxItem, 'checkboxItem');
const RadioItemGroup = ArkMenu.RadioItemGroup;
const RadioItem = withContext(ArkMenu.RadioItem, 'radioItem');
const ItemIndicator = withContext(ArkMenu.ItemIndicator, 'itemIndicator');
const ItemText = withContext(ArkMenu.ItemText, 'itemText');
const Separator = withContext(ArkMenu.Separator, 'separator');

export type ContextMenuRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const ContextMenu = {
  Root,
  ContextTrigger,
  Positioner,
  Content,
  ItemGroup,
  ItemGroupLabel,
  Item,
  CheckboxItem,
  RadioItemGroup,
  RadioItem,
  ItemIndicator,
  ItemText,
  Separator,
};
`})))()}n();export{t as default};