import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const alertRecipe = sva({
  slots: ['root', 'content', 'title', 'description', 'icon'],
  base: {
    root: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '3',
      p: '3.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      bg: 'bg.panel',
      color: 'fg.default',
    },
    icon: {
      flexShrink: 0,
      mt: '0.5',
    },
    content: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1',
    },
    title: {
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.strong',
    },
    description: {
      fontSize: 'xs',
      color: 'fg.muted',
      lineHeight: '1.5',
    },
  },
  variants: {
    tone: {
      info: {
        root: { borderColor: 'border.default' },
        icon: { color: 'fg.muted' },
      },
      success: {
        root: { borderColor: 'accent.default', bg: 'accent.subtle' },
        icon: { color: 'accent.hover' },
      },
      warning: {
        root: { borderColor: 'status.warning' },
        icon: { color: 'status.warning' },
      },
      danger: {
        root: { borderColor: 'status.danger' },
        icon: { color: 'status.danger' },
      },
    },
  },
  defaultVariants: {
    tone: 'info',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(alertRecipe);

const Root = withProvider('section', 'root');
const Content = withContext('div', 'content');
const Title = withContext('h3', 'title');
const Description = withContext('p', 'description');
const Icon = withContext('span', 'icon');

export type AlertRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Alert = {
  Root,
  Content,
  Title,
  Description,
  Icon,
};
`})))()}n();export{t as default};