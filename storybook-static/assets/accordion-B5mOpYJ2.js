import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Accordion as ArkAccordion } from '@ark-ui/react/accordion';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const accordionRecipe = sva({
  slots: ['root', 'item', 'itemTrigger', 'itemIndicator', 'itemContent'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      overflow: 'hidden',
    },
    item: {
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.default',
      _last: { borderBottomWidth: '0' },
    },
    itemTrigger: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '3',
      fontWeight: '600',
      color: 'fg.strong',
      bg: 'transparent',
      border: 'none',
      textAlign: 'left',
      cursor: 'pointer',
      transition: 'background-color 140ms ease, color 140ms ease',
      _hover: { bg: 'bg.subtle' },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '-2px',
      },
    },
    itemIndicator: {
      color: 'fg.muted',
      display: 'inline-flex',
      alignItems: 'center',
      flexShrink: 0,
      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), color 150ms ease',
      '&[data-state="open"]': { transform: 'rotate(180deg)', color: 'accent.hover' },
    },
    itemContent: {
      color: 'fg.muted',
      lineHeight: '1.6',
      overflow: 'hidden',
      '&[data-state="open"]': {
        animation: 'collapseDown 200ms cubic-bezier(0.16, 1, 0.3, 1)',
      },
      '&[data-state="closed"]': {
        animation: 'collapseUp 160ms cubic-bezier(0.4, 0, 1, 1) forwards',
      },
      '&[hidden]': { display: 'none' },
    },
  },
  variants: {
    variant: {
      outline: {
        root: {
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'border.default',
          borderRadius: 'md',
          bg: 'bg.panel',
        },
      },
      subtle: {
        root: {
          gap: '2',
        },
        item: {
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'border.default',
          borderRadius: 'md',
          bg: 'bg.subtle',
          overflow: 'hidden',
          _last: { borderBottomWidth: '1px' },
        },
      },
      flush: {
        root: {
          bg: 'transparent',
          borderRadius: '0',
        },
        itemTrigger: {
          px: '0',
          _hover: { bg: 'transparent', color: 'accent.hover' },
        },
        itemContent: {
          px: '0',
        },
      },
    },
    size: {
      sm: {
        itemTrigger: { px: '3', py: '2.5', fontSize: 'xs' },
        itemContent: { px: '3', pb: '3', fontSize: 'xs' },
      },
      md: {
        itemTrigger: { px: '4', py: '3', fontSize: 'xs' },
        itemContent: { px: '4', pb: '3.5', fontSize: 'xs' },
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(accordionRecipe);

const Root = withProvider(ArkAccordion.Root, 'root');
const Item = withContext(ArkAccordion.Item, 'item');
const ItemTrigger = withContext(ArkAccordion.ItemTrigger, 'itemTrigger');
const ItemIndicator = withContext(ArkAccordion.ItemIndicator, 'itemIndicator');
const ItemContent = withContext(ArkAccordion.ItemContent, 'itemContent');

export type AccordionRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Accordion = {
  Root,
  Item,
  ItemTrigger,
  ItemIndicator,
  ItemContent,
};
`})))()}n();export{t as default};