import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { cva, type RecipeVariantProps } from 'styled-system/css';
import { styled, type HTMLStyledProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const spinnerRecipe = cva({
  base: {
    display: 'inline-block',
    borderRadius: 'full',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: 'border.default',
    borderTopColor: 'accent.default',
    animation: 'spin 0.8s linear infinite',
  },
  variants: {
    size: {
      sm: { w: '4', h: '4' },
      md: { w: '6', h: '6' },
      lg: { w: '8', h: '8' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const StyledSpinner = styled('output', spinnerRecipe);

export type SpinnerProps = NoInlineStyle<HTMLStyledProps<'output'>> &
  RecipeVariantProps<typeof spinnerRecipe> & {
    label?: string;
  };

export function Spinner({ label = 'Loading', ...props }: SpinnerProps) {
  return <StyledSpinner aria-label={label} {...props} />;
}
`})))()}n();export{t as default};