import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const buttonRecipe = cva({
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
    borderColor: 'transparent',
    transitionProperty: 'background-color, border-color, color, opacity',
    transitionDuration: '150ms',
    _focusVisible: {
      outlineWidth: '2px',
      outlineStyle: 'solid',
      outlineColor: 'accent.default',
      outlineOffset: '2px',
    },
    _disabled: {
      opacity: 0.45,
      cursor: 'not-allowed',
      pointerEvents: 'none',
    },
    '&[data-loading]': {
      opacity: 0.7,
      cursor: 'wait',
    },
  },
  variants: {
    variant: {
      solid: {
        bg: 'accent.default',
        color: 'accent.fg',
        _hover: { bg: 'accent.hover' },
      },
      outline: {
        bg: 'bg.panel',
        color: 'fg.default',
        borderColor: 'border.default',
        _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
      },
      ghost: {
        bg: 'transparent',
        color: 'fg.default',
        _hover: { bg: 'bg.subtle' },
      },
      danger: {
        bg: 'danger.default',
        color: 'fg.strong',
        _hover: { opacity: 0.9 },
      },
    },
    size: {
      sm: { h: '8', px: '3', fontSize: 'xs' },
      md: { h: '9', px: '4', fontSize: 'sm' },
      lg: { h: '10', px: '5', fontSize: 'sm' },
    },
  },
  defaultVariants: {
    variant: 'solid',
    size: 'md',
  },
});

const StyledButton = styled(ark.button, buttonRecipe);

export type ButtonProps = NoInlineStyle<ComponentProps<typeof StyledButton>> & {
  loading?: boolean;
};

export function Button({ loading, disabled, type = 'button', ...props }: ButtonProps) {
  return (
    <StyledButton
      type={type}
      disabled={disabled || loading}
      data-loading={loading ? '' : undefined}
      {...props}
    />
  );
}
`})))()}n();export{t as default};