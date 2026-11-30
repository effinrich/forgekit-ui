import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Toggle as ArkToggle } from '@ark-ui/react/toggle';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const toggleRecipe = sva({
  slots: ['root', 'indicator'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2',
      borderRadius: 'md',
      fontWeight: '600',
      fontFamily: 'sans',
      cursor: 'pointer',
      transitionProperty: 'background-color, border-color, color',
      transitionDuration: '150ms',
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '2px',
      },
      _disabled: { opacity: '0.45', cursor: 'not-allowed' },
    },
    indicator: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  variants: {
    variant: {
      outline: {
        root: {
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'border.default',
          bg: 'bg.panel',
          color: 'fg.default',
          _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
          '&[data-state="on"]': {
            bg: 'accent.subtle',
            borderColor: 'accent.default',
            color: 'accent.hover',
          },
        },
      },
      subtle: {
        root: {
          border: 'none',
          bg: 'bg.subtle',
          color: 'fg.muted',
          _hover: { color: 'fg.strong' },
          '&[data-state="on"]': {
            bg: 'accent.default',
            color: 'accent.fg',
          },
        },
      },
      ghost: {
        root: {
          border: 'none',
          bg: 'transparent',
          color: 'fg.muted',
          _hover: { bg: 'bg.subtle', color: 'fg.strong' },
          '&[data-state="on"]': {
            bg: 'accent.subtle',
            color: 'accent.hover',
          },
        },
      },
    },
    size: {
      sm: { root: { h: '8', px: '2.5', fontSize: 'xs' } },
      md: { root: { h: '9', px: '3.5', fontSize: 'sm' } },
      lg: { root: { h: '10', px: '4', fontSize: 'sm' } },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(toggleRecipe);

const Root = withProvider(ArkToggle.Root, 'root');
const Indicator = withContext(ArkToggle.Indicator, 'indicator');

export type ToggleRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Toggle = {
  Root,
  Indicator,
  Context: ArkToggle.Context,
};
`})))()}n();export{t as default};