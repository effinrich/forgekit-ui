import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const codeRecipe = cva({
  base: {
    fontFamily: 'mono',
    fontSize: 'xs',
    px: '1.5',
    py: '0.5',
    borderRadius: 'sm',
    color: 'accent.hover',
  },
  variants: {
    variant: {
      subtle: { bg: 'bg.subtle' },
      outline: {
        bg: 'bg.panel',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'border.default',
      },
    },
  },
  defaultVariants: {
    variant: 'subtle',
  },
});

const StyledCode = styled(ark.code, codeRecipe);

export type CodeProps = NoInlineStyle<ComponentProps<typeof StyledCode>>;

export function Code(props: CodeProps) {
  return <StyledCode {...props} />;
}
`})))()}n();export{t as default};