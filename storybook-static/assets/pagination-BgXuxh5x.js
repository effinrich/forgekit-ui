import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Pagination as ArkPagination } from '@ark-ui/react/pagination';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const paginationRecipe = sva({
  slots: ['root', 'prevTrigger', 'nextTrigger', 'item', 'ellipsis'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
    },
    prevTrigger: {
      px: '2.5',
      h: '8',
      display: 'inline-flex',
      alignItems: 'center',
      borderRadius: 'md',
      fontSize: 'xs',
      fontWeight: '500',
      color: 'fg.default',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle' },
      _disabled: { opacity: 0.45, cursor: 'not-allowed' },
    },
    nextTrigger: {
      px: '2.5',
      h: '8',
      display: 'inline-flex',
      alignItems: 'center',
      borderRadius: 'md',
      fontSize: 'xs',
      fontWeight: '500',
      color: 'fg.default',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle' },
      _disabled: { opacity: 0.45, cursor: 'not-allowed' },
    },
    item: {
      minW: '8',
      h: '8',
      px: '2',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'md',
      fontFamily: 'mono',
      fontSize: 'xs',
      color: 'fg.muted',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      cursor: 'pointer',
      _hover: { color: 'fg.strong', bg: 'bg.subtle' },
      '&[data-selected]': {
        bg: 'accent.default',
        borderColor: 'accent.default',
        color: 'accent.fg',
        fontWeight: '600',
      },
    },
    ellipsis: {
      px: '1.5',
      fontSize: 'xs',
      color: 'fg.muted',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(paginationRecipe);

const Root = withProvider(ArkPagination.Root, 'root');
const PrevTrigger = withContext(ArkPagination.PrevTrigger, 'prevTrigger');
const NextTrigger = withContext(ArkPagination.NextTrigger, 'nextTrigger');
const Item = withContext(ArkPagination.Item, 'item');
const Ellipsis = withContext(ArkPagination.Ellipsis, 'ellipsis');

export type PaginationRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Pagination = {
  Root,
  Context: ArkPagination.Context,
  PrevTrigger,
  NextTrigger,
  Item,
  Ellipsis,
};
`})))()}n();export{t as default};