import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const inputRecipe = cva({
  base: {
    width: '100%',
    fontFamily: 'sans',
    color: 'fg.default',
    bg: 'bg.canvas',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'border.default',
    borderRadius: 'md',
    transitionProperty: 'border-color, box-shadow',
    transitionDuration: '150ms',
    _placeholder: { color: 'fg.subtle' },
    _focusVisible: {
      outline: 'none',
      borderColor: 'accent.default',
    },
    '&[data-invalid]': {
      borderColor: 'danger.default',
    },
    _disabled: { opacity: 0.5, cursor: 'not-allowed' },
  },
  variants: {
    size: {
      sm: { h: '8', px: '2.5', fontSize: 'xs' },
      md: { h: '9', px: '3', fontSize: 'sm' },
      lg: { h: '10', px: '3.5', fontSize: 'sm' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const StyledInput = styled(ark.input, inputRecipe);

export type InputProps = NoInlineStyle<ComponentProps<typeof StyledInput>> & {
  invalid?: boolean;
};

export function Input({ invalid, ...props }: InputProps) {
  return <StyledInput data-invalid={invalid ? '' : undefined} aria-invalid={invalid} {...props} />;
}
`})))()}n();export{t as default};