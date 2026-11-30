import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const breadcrumbRecipe = sva({
  slots: ['root', 'list', 'item', 'link', 'separator', 'currentPage'],
  base: {
    root: {
      display: 'block',
    },
    list: {
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1.5',
      listStyle: 'none',
      margin: '0',
      padding: '0',
      fontSize: 'xs',
    },
    item: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
    },
    link: {
      color: 'fg.muted',
      textDecoration: 'none',
      borderRadius: 'xs',
      transitionProperty: 'color',
      transitionDuration: '120ms',
      _hover: { color: 'accent.hover', textDecoration: 'underline' },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '2px',
      },
    },
    separator: {
      display: 'inline-flex',
      alignItems: 'center',
      color: 'fg.subtle',
      userSelect: 'none',
    },
    currentPage: {
      color: 'fg.strong',
      fontWeight: '600',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(breadcrumbRecipe);

const Root = withProvider(ark.nav, 'root');
const List = withContext(ark.ol, 'list');
const Item = withContext(ark.li, 'item');
const Link = withContext(ark.a, 'link');
const Separator = withContext(ark.span, 'separator');
const CurrentPage = withContext(ark.span, 'currentPage');

export type BreadcrumbRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Breadcrumb = {
  Root,
  List,
  Item,
  Link,
  Separator,
  CurrentPage,
};
`})))()}n();export{t as default};