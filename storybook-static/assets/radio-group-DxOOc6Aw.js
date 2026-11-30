import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { RadioGroup as ArkRadioGroup } from '@ark-ui/react/radio-group';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const radioGroupRecipe = sva({
  slots: ['root', 'label', 'item', 'itemText', 'itemControl'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2.5',
      '&[data-orientation="horizontal"]': { flexDirection: 'row', gap: '4' },
    },
    label: {
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.muted',
    },
    item: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2',
      cursor: 'pointer',
    },
    itemControl: {
      w: '4',
      h: '4',
      borderRadius: 'full',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      bg: 'bg.canvas',
      transitionProperty: 'border-color, box-shadow',
      transitionDuration: '150ms',
      '&[data-state="checked"]': {
        borderColor: 'accent.default',
        borderWidth: '5px',
      },
    },
    itemText: {
      fontSize: 'sm',
      color: 'fg.default',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(radioGroupRecipe);

const Root = withProvider(ArkRadioGroup.Root, 'root');
const Label = withContext(ArkRadioGroup.Label, 'label');
const Item = withContext(ArkRadioGroup.Item, 'item');
const ItemText = withContext(ArkRadioGroup.ItemText, 'itemText');
const ItemControl = withContext(ArkRadioGroup.ItemControl, 'itemControl');

export type RadioGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const RadioGroup = {
  Root,
  Label,
  Item,
  ItemText,
  ItemControl,
  ItemHiddenInput: ArkRadioGroup.ItemHiddenInput,
};
`})))()}n();export{t as default};