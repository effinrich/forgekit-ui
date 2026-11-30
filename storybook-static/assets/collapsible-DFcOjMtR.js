import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Collapsible as ArkCollapsible } from '@ark-ui/react/collapsible';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const collapsibleRecipe = sva({
  slots: ['root', 'trigger', 'indicator', 'content'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      bg: 'bg.panel',
      overflow: 'hidden',
    },
    trigger: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      px: '4',
      py: '3',
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.strong',
      bg: 'transparent',
      border: 'none',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle' },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '-2px',
      },
    },
    indicator: {
      display: 'inline-flex',
      alignItems: 'center',
      color: 'fg.muted',
      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      '&[data-state="open"]': { transform: 'rotate(180deg)', color: 'accent.hover' },
    },
    content: {
      px: '4',
      pb: '3.5',
      fontSize: 'xs',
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
});

const { withProvider, withContext } = createSlotRecipeContext(collapsibleRecipe);

const Root = withProvider(ArkCollapsible.Root, 'root');
const Trigger = withContext(ArkCollapsible.Trigger, 'trigger');
const Indicator = withContext(ArkCollapsible.Indicator, 'indicator');
const Content = withContext(ArkCollapsible.Content, 'content');

export type CollapsibleRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Collapsible = {
  Root,
  Trigger,
  Indicator,
  Content,
};
`})))()}n();export{t as default};