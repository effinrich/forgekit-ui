import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const headingRecipe = cva({
  base: {
    fontFamily: 'display',
    fontWeight: '700',
    color: 'fg.strong',
    letterSpacing: '-0.015em',
    lineHeight: '1.25',
  },
  variants: {
    size: {
      sm: { fontSize: 'md' },
      md: { fontSize: 'lg' },
      lg: { fontSize: 'xl' },
      xl: { fontSize: '2xl' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const StyledHeading = styled(ark.h2, headingRecipe);

export type HeadingProps = NoInlineStyle<ComponentProps<typeof StyledHeading>>;

export function Heading(props: HeadingProps) {
  return <StyledHeading {...props} />;
}
`})))()}n();export{t as default};