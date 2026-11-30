import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { cva } from 'styled-system/css';
import { styled, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const linkRecipe = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1.5',
    fontFamily: 'sans',
    fontSize: 'sm',
    fontWeight: '500',
    textDecoration: 'none',
    cursor: 'pointer',
    transitionProperty: 'color',
    transitionDuration: '150ms',
    _hover: { textDecoration: 'underline', textUnderlineOffset: '4px' },
    _focusVisible: {
      outlineWidth: '2px',
      outlineStyle: 'solid',
      outlineColor: 'accent.default',
      outlineOffset: '2px',
    },
    '&[data-current]': { color: 'accent.hover' },
  },
  variants: {
    tone: {
      accent: { color: 'accent.hover' },
      default: { color: 'fg.default' },
      muted: { color: 'fg.muted', _hover: { color: 'fg.default' } },
    },
  },
  defaultVariants: {
    tone: 'accent',
  },
});

const StyledLink = styled(ark.a, linkRecipe);

export type LinkProps = NoInlineStyle<ComponentProps<typeof StyledLink>> & {
  current?: boolean;
};

export function Link({ current, ...props }: LinkProps) {
  return <StyledLink data-current={current ? '' : undefined} {...props} />;
}
`})))()}n();export{t as default};