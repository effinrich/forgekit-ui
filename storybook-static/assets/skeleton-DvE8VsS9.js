import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { cva, type RecipeVariantProps } from 'styled-system/css';
import { styled, type HTMLStyledProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const skeletonRecipe = cva({
  base: {
    display: 'block',
    bg: 'bg.muted',
    borderRadius: 'sm',
    opacity: 0.7,
  },
  variants: {
    height: {
      xs: { h: '3' },
      sm: { h: '4' },
      md: { h: '8' },
      lg: { h: '20' },
    },
    width: {
      full: { w: '100%' },
      half: { w: '50%' },
      quarter: { w: '25%' },
    },
  },
  defaultVariants: {
    height: 'sm',
    width: 'full',
  },
});

const StyledSkeleton = styled('div', skeletonRecipe);

export type SkeletonProps = NoInlineStyle<HTMLStyledProps<'div'>> &
  RecipeVariantProps<typeof skeletonRecipe>;

export function Skeleton(props: SkeletonProps) {
  return <StyledSkeleton aria-hidden="true" {...props} />;
}
`})))()}n();export{t as default};