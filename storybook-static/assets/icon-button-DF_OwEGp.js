import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const iconButtonRecipe = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'md',
    cursor: 'pointer',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'border.default',
    bg: 'bg.panel',
    color: 'fg.default',
    transitionProperty: 'background-color, border-color, color',
    transitionDuration: '150ms',
    _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
    _focusVisible: {
      outlineWidth: '2px',
      outlineStyle: 'solid',
      outlineColor: 'accent.default',
      outlineOffset: '2px',
    },
    _disabled: { opacity: 0.45, cursor: 'not-allowed' },
  },
  variants: {
    variant: {
      outline: { bg: 'bg.panel', borderColor: 'border.default' },
      solid: {
        bg: 'accent.default',
        borderColor: 'accent.default',
        color: 'accent.fg',
        _hover: { bg: 'accent.hover', borderColor: 'accent.hover' },
      },
      ghost: { bg: 'transparent', borderColor: 'transparent' },
    },
    size: {
      sm: { w: '8', h: '8' },
      md: { w: '9', h: '9' },
      lg: { w: '10', h: '10' },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

const StyledIconButton = styled(ark.button, iconButtonRecipe);

export type IconButtonProps = NoInlineStyle<ComponentProps<typeof StyledIconButton>> & {
  'aria-label': string;
};

export function IconButton({ type = 'button', ...props }: IconButtonProps) {
  return <StyledIconButton type={type} {...props} />;
}
`})))()}n();export{t as default};