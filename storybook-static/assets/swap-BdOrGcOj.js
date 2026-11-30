import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Swap as ArkSwap } from '@ark-ui/react/swap';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const swapRecipe = sva({
  slots: ['root', 'indicator'],
  base: {
    root: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    indicator: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      '&[data-state="open"]': {
        animation: 'swapIn 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      },
      '&[hidden]': { display: 'none' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(swapRecipe);

const Root = withProvider(ArkSwap.Root, 'root');
const Indicator = withContext(ArkSwap.Indicator, 'indicator');

export type SwapRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Swap = {
  Root,
  Indicator,
};
`})))()}n();export{t as default};