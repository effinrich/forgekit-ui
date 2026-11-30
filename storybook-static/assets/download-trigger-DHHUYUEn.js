import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { DownloadTrigger as ArkDownloadTrigger } from '@ark-ui/react/download-trigger';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const downloadTriggerRecipe = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2',
    borderRadius: 'md',
    fontWeight: '600',
    fontFamily: 'sans',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    borderWidth: '1px',
    borderStyle: 'solid',
    transitionProperty: 'background-color, border-color, color',
    transitionDuration: '150ms',
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'accent.default',
      outlineOffset: '2px',
    },
    _disabled: { opacity: '0.45', cursor: 'not-allowed', pointerEvents: 'none' },
  },
  variants: {
    variant: {
      solid: {
        bg: 'accent.default',
        borderColor: 'accent.default',
        color: 'accent.fg',
        _hover: { bg: 'accent.hover', borderColor: 'accent.hover' },
      },
      outline: {
        bg: 'bg.panel',
        borderColor: 'border.default',
        color: 'fg.default',
        _hover: { bg: 'bg.subtle', borderColor: 'border.strong', color: 'fg.strong' },
      },
      ghost: {
        bg: 'transparent',
        borderColor: 'transparent',
        color: 'fg.muted',
        _hover: { bg: 'bg.subtle', color: 'fg.strong' },
      },
    },
    size: {
      sm: { h: '8', px: '3', fontSize: 'xs' },
      md: { h: '9', px: '3.5', fontSize: 'sm' },
      lg: { h: '10', px: '4', fontSize: 'sm' },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

const StyledDownloadTrigger = styled(ArkDownloadTrigger, downloadTriggerRecipe);

export type DownloadTriggerProps = NoInlineStyle<ComponentProps<typeof StyledDownloadTrigger>>;

export const DownloadTrigger = StyledDownloadTrigger;
`})))()}n();export{t as default};