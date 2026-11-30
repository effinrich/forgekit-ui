import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Marquee as ArkMarquee } from '@ark-ui/react/marquee';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const marqueeRecipe = sva({
  slots: ['root', 'viewport', 'content', 'item', 'edge'],
  base: {
    root: {
      position: 'relative',
      width: '100%',
      overflow: 'hidden',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      py: '2.5',
    },
    viewport: {
      display: 'flex',
      overflow: 'hidden',
      width: '100%',
    },
    content: {
      display: 'flex',
      alignItems: 'center',
      gap: '3',
      flexShrink: 0,
      animation: 'marqueeX var(--marquee-duration, 18s) linear infinite',
      '[data-state="paused"] &': {
        animationPlayState: 'paused',
      },
    },
    item: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2',
      px: '3',
      py: '1',
      borderRadius: 'sm',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.subtle',
      bg: 'bg.subtle',
      fontFamily: 'mono',
      fontSize: 'xs',
      color: 'fg.default',
      whiteSpace: 'nowrap',
    },
    edge: {
      position: 'absolute',
      top: '0',
      bottom: '0',
      w: '10',
      zIndex: '2',
      pointerEvents: 'none',
      '&[data-side="start"]': {
        left: '0',
        backgroundImage: 'linear-gradient(to right, var(--colors-bg-panel), transparent)',
      },
      '&[data-side="end"]': {
        right: '0',
        backgroundImage: 'linear-gradient(to left, var(--colors-bg-panel), transparent)',
      },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(marqueeRecipe);

const Root = withProvider(ArkMarquee.Root, 'root');
const Viewport = withContext(ArkMarquee.Viewport, 'viewport');
const Content = withContext(ArkMarquee.Content, 'content');
const Item = withContext(ArkMarquee.Item, 'item');
const Edge = withContext(ArkMarquee.Edge, 'edge');

export type MarqueeRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Marquee = {
  Root,
  Viewport,
  Content,
  Item,
  Edge,
  Context: ArkMarquee.Context,
};
`})))()}n();export{t as default};