import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const tableRecipe = sva({
  slots: ['root', 'caption', 'head', 'body', 'row', 'header', 'cell'],
  base: {
    root: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 'xs',
      color: 'fg.default',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
    },
    caption: {
      captionSide: 'bottom',
      mt: '2',
      fontSize: 'xs',
      color: 'fg.muted',
      textAlign: 'left',
    },
    head: {
      bg: 'bg.canvas',
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.default',
    },
    body: {},
    row: {
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.default',
      _hover: { bg: 'bg.subtle' },
      _last: { borderBottomWidth: '0' },
    },
    header: {
      px: '3',
      py: '2.5',
      textAlign: 'left',
      fontSize: '2xs',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'fg.muted',
    },
    cell: {
      px: '3',
      py: '2.5',
      fontVariantNumeric: 'tabular-nums',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(tableRecipe);

const Root = withProvider('table', 'root');
const Caption = withContext('caption', 'caption');
const Head = withContext('thead', 'head');
const Body = withContext('tbody', 'body');
const Row = withContext('tr', 'row');
const Header = withContext('th', 'header');
const Cell = withContext('td', 'cell');

export type TableRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Table = {
  Root,
  Caption,
  Head,
  Body,
  Row,
  Header,
  Cell,
};
`})))()}n();export{t as default};