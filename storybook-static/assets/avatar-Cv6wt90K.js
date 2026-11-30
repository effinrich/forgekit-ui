import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Avatar as ArkAvatar } from '@ark-ui/react/avatar';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const avatarRecipe = sva({
  slots: ['root', 'fallback', 'image'],
  base: {
    root: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'md',
      overflow: 'hidden',
      bg: 'bg.subtle',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      flexShrink: 0,
    },
    fallback: {
      fontFamily: 'mono',
      fontWeight: '600',
      color: 'accent.hover',
      userSelect: 'none',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
  },
  variants: {
    size: {
      sm: { root: { w: '7', h: '7' }, fallback: { fontSize: '2xs' } },
      md: { root: { w: '9', h: '9' }, fallback: { fontSize: 'xs' } },
      lg: { root: { w: '12', h: '12' }, fallback: { fontSize: 'sm' } },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(avatarRecipe);

const Root = withProvider(ArkAvatar.Root, 'root');
const Fallback = withContext(ArkAvatar.Fallback, 'fallback');
const Image = withContext(ArkAvatar.Image, 'image');

export type AvatarRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Avatar = {
  Root,
  Fallback,
  Image,
};
`})))()}n();export{t as default};