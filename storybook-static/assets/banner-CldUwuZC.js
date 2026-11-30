import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const bannerRecipe = sva({
  slots: ['root', 'icon', 'content', 'title', 'description', 'actions', 'closeTrigger'],
  base: {
    root: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '3',
      width: '100%',
      px: '4',
      py: '2.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      fontSize: 'xs',
      color: 'fg.default',
    },
    icon: {
      display: 'inline-flex',
      alignItems: 'center',
      flexShrink: 0,
    },
    content: {
      display: 'flex',
      alignItems: 'baseline',
      flexWrap: 'wrap',
      gap: '2',
      flex: '1',
      minW: '0',
    },
    title: {
      fontWeight: '600',
      color: 'fg.strong',
      fontSize: 'xs',
      margin: '0',
    },
    description: {
      color: 'fg.muted',
      fontSize: 'xs',
      margin: '0',
    },
    actions: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2',
      flexShrink: 0,
    },
    closeTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '6',
      w: '6',
      borderRadius: 'sm',
      border: 'none',
      bg: 'transparent',
      color: 'fg.muted',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'fg.strong' },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '1px',
      },
    },
  },
  variants: {
    tone: {
      neutral: {
        root: { bg: 'bg.panel', borderColor: 'border.default' },
        icon: { color: 'fg.muted' },
      },
      info: {
        root: { bg: 'bg.subtle', borderColor: 'border.strong' },
        icon: { color: 'accent.hover' },
      },
      success: {
        root: { bg: 'status.emerald.bg', borderColor: 'status.emerald.border' },
        icon: { color: 'status.emerald.fg' },
      },
      warning: {
        root: { bg: 'status.amber.bg', borderColor: 'status.amber.border' },
        icon: { color: 'status.amber.fg' },
      },
      danger: {
        root: { bg: 'status.crimson.bg', borderColor: 'status.crimson.border' },
        icon: { color: 'status.crimson.fg' },
      },
    },
  },
  defaultVariants: {
    tone: 'info',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(bannerRecipe);

const Root = withProvider(ark.aside, 'root');
const Icon = withContext(ark.span, 'icon');
const Content = withContext(ark.div, 'content');
const Title = withContext(ark.p, 'title');
const Description = withContext(ark.p, 'description');
const Actions = withContext(ark.div, 'actions');
const CloseTrigger = withContext(ark.button, 'closeTrigger');

export type BannerRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Banner = {
  Root,
  Icon,
  Content,
  Title,
  Description,
  Actions,
  CloseTrigger,
};
`})))()}n();export{t as default};