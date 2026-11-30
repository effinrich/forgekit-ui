import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const iconRecipe = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: 'currentColor',
    '& svg': {
      width: '100%',
      height: '100%',
    },
  },
  variants: {
    size: {
      xs: { w: '3.5', h: '3.5' },
      sm: { w: '4', h: '4' },
      md: { w: '5', h: '5' },
      lg: { w: '6', h: '6' },
    },
    tone: {
      inherit: { color: 'currentColor' },
      accent: { color: 'accent.default' },
      muted: { color: 'fg.muted' },
      danger: { color: 'danger.fg' },
    },
  },
  defaultVariants: {
    size: 'sm',
    tone: 'inherit',
  },
});

const StyledIcon = styled(ark.span, iconRecipe);

export type IconProps = NoInlineStyle<ComponentProps<typeof StyledIcon>>;

export function Icon(props: IconProps) {
  return <StyledIcon aria-hidden="true" {...props} />;
}
`})))()}n();export{t as default};