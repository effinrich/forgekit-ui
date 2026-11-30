import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { HoverCard as ArkHoverCard } from '@ark-ui/react/hover-card';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const hoverCardRecipe = sva({
  slots: ['trigger', 'positioner', 'content'],
  base: {
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      fontSize: 'sm',
      fontWeight: '600',
      color: 'accent.hover',
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
      cursor: 'pointer',
    },
    positioner: { zIndex: 50 },
    content: {
      width: '280px',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      p: '4',
      color: 'fg.default',
      '&[hidden], &[data-state="closed"]': { display: 'none' },
    },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(hoverCardRecipe);

const Root = withRootProvider(ArkHoverCard.Root);
const Trigger = withContext(ArkHoverCard.Trigger, 'trigger');
const Positioner = withContext(ArkHoverCard.Positioner, 'positioner');
const Content = withContext(ArkHoverCard.Content, 'content');

export type HoverCardRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const HoverCard = {
  Root,
  Trigger,
  Positioner,
  Content,
};
`})))()}n();export{t as default};