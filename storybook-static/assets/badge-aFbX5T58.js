import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const badgeRecipe = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1.5',
    fontFamily: 'mono',
    fontSize: 'xs',
    fontWeight: '500',
    px: '2',
    py: '0.5',
    borderRadius: 'sm',
    borderWidth: '1px',
    borderStyle: 'solid',
    whiteSpace: 'nowrap',
  },
  variants: {
    tone: {
      neutral: { bg: 'bg.subtle', color: 'fg.default', borderColor: 'border.default' },
      emerald: { bg: 'bg.panel', color: 'accent.hover', borderColor: 'accent.default' },
      amber: { bg: 'bg.panel', color: 'warning.fg', borderColor: 'warning.default' },
      crimson: { bg: 'bg.panel', color: 'danger.fg', borderColor: 'danger.default' },
    },
  },
  defaultVariants: {
    tone: 'neutral',
  },
});

const StyledBadge = styled(ark.span, badgeRecipe);

export type BadgeProps = NoInlineStyle<ComponentProps<typeof StyledBadge>>;

export function Badge(props: BadgeProps) {
  return <StyledBadge {...props} />;
}
`})))()}n();export{t as default};