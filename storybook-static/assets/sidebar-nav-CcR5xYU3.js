import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const sidebarNavRecipe = sva({
  slots: ['root', 'group', 'groupLabel', 'list', 'item', 'link', 'badge'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4',
      width: '100%',
    },
    group: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1',
    },
    groupLabel: {
      px: '2.5',
      py: '1',
      fontFamily: 'mono',
      fontSize: '2xs',
      fontWeight: '600',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'fg.subtle',
      margin: '0',
    },
    list: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5',
      listStyle: 'none',
      margin: '0',
      padding: '0',
    },
    item: {
      display: 'block',
    },
    link: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '2',
      width: '100%',
      px: '2.5',
      py: '2',
      borderRadius: 'md',
      fontSize: 'xs',
      fontWeight: '500',
      color: 'fg.muted',
      textDecoration: 'none',
      cursor: 'pointer',
      transitionProperty: 'background-color, color',
      transitionDuration: '120ms',
      _hover: { bg: 'bg.subtle', color: 'fg.strong' },
      '&[aria-current="page"]': {
        bg: 'accent.subtle',
        color: 'accent.hover',
        fontWeight: '600',
        _before: {
          content: '""',
          position: 'absolute',
          left: '0',
          top: '1.5',
          bottom: '1.5',
          w: '0.5',
          borderRadius: 'full',
          bg: 'accent.default',
        },
      },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '-2px',
      },
    },
    badge: {
      fontFamily: 'mono',
      fontSize: '2xs',
      color: 'fg.subtle',
      fontVariantNumeric: 'tabular-nums',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(sidebarNavRecipe);

const Root = withProvider(ark.nav, 'root');
const Group = withContext(ark.div, 'group');
const GroupLabel = withContext(ark.p, 'groupLabel');
const List = withContext(ark.ul, 'list');
const Item = withContext(ark.li, 'item');
const Link = withContext(ark.a, 'link');
const Badge = withContext(ark.span, 'badge');

export type SidebarNavRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const SidebarNav = {
  Root,
  Group,
  GroupLabel,
  List,
  Item,
  Link,
  Badge,
};
`})))()}n();export{t as default};