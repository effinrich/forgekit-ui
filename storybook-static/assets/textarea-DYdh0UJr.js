import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const textareaRecipe = cva({
  base: {
    width: '100%',
    minH: '24',
    p: '3',
    fontFamily: 'sans',
    fontSize: 'sm',
    color: 'fg.default',
    bg: 'bg.canvas',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'border.default',
    borderRadius: 'md',
    _placeholder: { color: 'fg.subtle' },
    _focusVisible: {
      outline: 'none',
      borderColor: 'accent.default',
    },
    '&[data-invalid]': { borderColor: 'danger.default' },
    '&[data-resize="none"]': { resize: 'none' },
    '&[data-resize="vertical"]': { resize: 'vertical' },
  },
  variants: {
    size: {
      sm: { fontSize: 'xs', p: '2.5' },
      md: { fontSize: 'sm', p: '3' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const StyledTextarea = styled(ark.textarea, textareaRecipe);

export type TextareaProps = NoInlineStyle<ComponentProps<typeof StyledTextarea>> & {
  invalid?: boolean;
  resizeMode?: 'none' | 'vertical';
};

export function Textarea({ invalid, resizeMode = 'vertical', ...props }: TextareaProps) {
  return (
    <StyledTextarea
      data-invalid={invalid ? '' : undefined}
      data-resize={resizeMode}
      aria-invalid={invalid}
      {...props}
    />
  );
}
`})))()}n();export{t as default};