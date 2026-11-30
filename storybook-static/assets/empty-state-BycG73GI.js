import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const emptyStateRecipe = sva({
  slots: ['root', 'icon', 'title', 'description', 'actions'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      gap: '2.5',
      width: '100%',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'dashed',
      borderColor: 'border.default',
      bg: 'bg.panel',
    },
    icon: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '10',
      w: '10',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.subtle',
      color: 'fg.muted',
    },
    title: {
      fontFamily: 'heading',
      fontWeight: '600',
      color: 'fg.strong',
      margin: '0',
    },
    description: {
      maxW: 'sm',
      fontSize: 'xs',
      color: 'fg.muted',
      lineHeight: '1.5',
      margin: '0',
    },
    actions: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '2',
      mt: '1.5',
    },
  },
  variants: {
    size: {
      sm: {
        root: { p: '5' },
        title: { fontSize: 'sm' },
      },
      md: {
        root: { p: '8' },
        title: { fontSize: 'md' },
      },
      lg: {
        root: { p: '12' },
        title: { fontSize: 'lg' },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(emptyStateRecipe);

const Root = withProvider(ark.section, 'root');
const Icon = withContext(ark.div, 'icon');
const Title = withContext(ark.h3, 'title');
const Description = withContext(ark.p, 'description');
const Actions = withContext(ark.div, 'actions');

export type EmptyStateRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const EmptyState = {
  Root,
  Icon,
  Title,
  Description,
  Actions,
};
`})))()}n();export{t as default};