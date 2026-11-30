import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const textRecipe = cva({
  base: {
    fontFamily: 'sans',
    lineHeight: '1.5',
    '&[data-truncate]': {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
  },
  variants: {
    size: {
      xs: { fontSize: 'xs' },
      sm: { fontSize: 'sm' },
      md: { fontSize: 'md' },
      lg: { fontSize: 'lg' },
    },
    tone: {
      default: { color: 'fg.default' },
      muted: { color: 'fg.muted' },
      subtle: { color: 'fg.subtle' },
      accent: { color: 'accent.hover' },
    },
  },
  defaultVariants: {
    size: 'sm',
    tone: 'default',
  },
});

const StyledText = styled(ark.p, textRecipe);

export type TextProps = NoInlineStyle<ComponentProps<typeof StyledText>> & {
  truncate?: boolean;
};

export function Text({ truncate, ...props }: TextProps) {
  return <StyledText data-truncate={truncate ? '' : undefined} {...props} />;
}
`})))()}n();export{t as default};