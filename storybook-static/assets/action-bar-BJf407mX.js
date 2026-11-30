import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const actionBarRecipe = sva({
  slots: ['root', 'selectionBadge', 'separator', 'actions', 'closeTrigger'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '2.5',
      px: '3.5',
      py: '2',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      bg: 'bg.panel',
      boxShadow: 'elevated',
      color: 'fg.default',
    },
    selectionBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
      px: '2',
      py: '0.5',
      borderRadius: 'sm',
      bg: 'accent.subtle',
      color: 'accent.hover',
      fontFamily: 'mono',
      fontSize: 'xs',
      fontWeight: '600',
      fontVariantNumeric: 'tabular-nums',
    },
    separator: {
      w: '1px',
      h: '5',
      bg: 'border.default',
      flexShrink: 0,
    },
    actions: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
    },
    closeTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '7',
      w: '7',
      borderRadius: 'sm',
      border: 'none',
      bg: 'transparent',
      color: 'fg.muted',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'fg.strong' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(actionBarRecipe);

const Root = withProvider(ark.div, 'root');
const SelectionBadge = withContext(ark.span, 'selectionBadge');
const Separator = withContext(ark.span, 'separator');
const Actions = withContext(ark.div, 'actions');
const CloseTrigger = withContext(ark.button, 'closeTrigger');

export type ActionBarRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const ActionBar = {
  Root,
  SelectionBadge,
  Separator,
  Actions,
  CloseTrigger,
};
`})))()}n();export{t as default};