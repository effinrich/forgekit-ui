import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ToggleGroup as ArkToggleGroup } from '@ark-ui/react/toggle-group';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const toggleGroupRecipe = sva({
  slots: ['root', 'item'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      p: '0.5',
      gap: '0.5',
    },
    item: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1.5',
      h: '8',
      minW: '8',
      px: '2.5',
      borderRadius: 'sm',
      fontSize: 'xs',
      fontWeight: '500',
      color: 'fg.muted',
      bg: 'transparent',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 140ms ease, color 140ms ease',
      _hover: { bg: 'bg.subtle', color: 'fg.default' },
      '&[data-state="on"]': {
        bg: 'accent.subtle',
        color: 'accent.hover',
        fontWeight: '600',
      },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '1px',
      },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(toggleGroupRecipe);

const Root = withProvider(ArkToggleGroup.Root, 'root');
const Item = withContext(ArkToggleGroup.Item, 'item');

export type ToggleGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const ToggleGroup = {
  Root,
  Item,
};
`})))()}n();export{t as default};