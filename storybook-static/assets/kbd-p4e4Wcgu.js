import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const kbdRecipe = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    fontFamily: 'mono',
    fontWeight: '500',
    color: 'fg.default',
    bg: 'bg.subtle',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'border.strong',
    borderRadius: 'sm',
  },
  variants: {
    size: {
      sm: { fontSize: '2xs', px: '1.5', py: '0.5' },
      md: { fontSize: 'xs', px: '2', py: '0.5' },
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});

const StyledKbd = styled(ark.kbd, kbdRecipe);

export type KbdProps = NoInlineStyle<ComponentProps<typeof StyledKbd>>;

export function Kbd(props: KbdProps) {
  return <StyledKbd {...props} />;
}
`})))()}n();export{t as default};