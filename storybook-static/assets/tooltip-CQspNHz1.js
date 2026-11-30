import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Tooltip as ArkTooltip } from '@ark-ui/react/tooltip';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const tooltipRecipe = sva({
  slots: ['trigger', 'positioner', 'content'],
  base: {
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      px: '2.5',
      py: '1.5',
      fontSize: 'xs',
      fontWeight: '500',
      borderRadius: 'md',
      bg: 'bg.panel',
      color: 'fg.default',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      cursor: 'pointer',
    },
    positioner: { zIndex: 55 },
    content: {
      px: '2.5',
      py: '1.5',
      borderRadius: 'sm',
      bg: 'bg.subtle',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      color: 'fg.strong',
      fontSize: 'xs',
      fontWeight: '500',
      maxW: 'xs',
      '&[hidden], &[data-state="closed"]': { display: 'none' },
    },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(tooltipRecipe);

const Root = withRootProvider(ArkTooltip.Root);
const Trigger = withContext(ArkTooltip.Trigger, 'trigger');
const Positioner = withContext(ArkTooltip.Positioner, 'positioner');
const Content = withContext(ArkTooltip.Content, 'content');

export type TooltipRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Tooltip = {
  Root,
  Trigger,
  Positioner,
  Content,
};
`})))()}n();export{t as default};