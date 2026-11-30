import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Carousel as ArkCarousel } from '@ark-ui/react/carousel';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const carouselRecipe = sva({
  slots: [
    'root',
    'control',
    'prevTrigger',
    'nextTrigger',
    'indicatorGroup',
    'indicator',
    'itemGroup',
    'item',
    'progressText',
  ],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '3',
      width: '100%',
    },
    itemGroup: {
      display: 'flex',
      overflowX: 'hidden',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
    },
    item: {
      flex: '0 0 100%',
      minW: '100%',
      p: '5',
    },
    control: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '3',
    },
    prevTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1.5',
      h: '8',
      px: '2.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.default',
      fontSize: 'xs',
      fontWeight: '600',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
      _disabled: { opacity: '0.4', cursor: 'not-allowed' },
    },
    nextTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1.5',
      h: '8',
      px: '2.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.default',
      fontSize: 'xs',
      fontWeight: '600',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
      _disabled: { opacity: '0.4', cursor: 'not-allowed' },
    },
    indicatorGroup: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
    },
    indicator: {
      h: '2',
      w: '2',
      p: '0',
      borderRadius: 'full',
      border: 'none',
      bg: 'border.strong',
      cursor: 'pointer',
      transitionProperty: 'background-color, width',
      transitionDuration: '150ms',
      '&[data-current]': {
        w: '5',
        bg: 'accent.default',
      },
    },
    progressText: {
      fontFamily: 'mono',
      fontSize: 'xs',
      color: 'fg.muted',
      fontVariantNumeric: 'tabular-nums',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(carouselRecipe);

const Root = withProvider(ArkCarousel.Root, 'root');
const Control = withContext(ArkCarousel.Control, 'control');
const PrevTrigger = withContext(ArkCarousel.PrevTrigger, 'prevTrigger');
const NextTrigger = withContext(ArkCarousel.NextTrigger, 'nextTrigger');
const IndicatorGroup = withContext(ArkCarousel.IndicatorGroup, 'indicatorGroup');
const Indicator = withContext(ArkCarousel.Indicator, 'indicator');
const ItemGroup = withContext(ArkCarousel.ItemGroup, 'itemGroup');
const Item = withContext(ArkCarousel.Item, 'item');
const ProgressText = withContext(ArkCarousel.ProgressText, 'progressText');

export type CarouselRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Carousel = {
  Root,
  Control,
  PrevTrigger,
  NextTrigger,
  IndicatorGroup,
  Indicator,
  ItemGroup,
  Item,
  ProgressText,
  Context: ArkCarousel.Context,
};
`})))()}n();export{t as default};