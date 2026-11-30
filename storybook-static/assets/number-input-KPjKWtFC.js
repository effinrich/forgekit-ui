import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { NumberInput as ArkNumberInput } from '@ark-ui/react/number-input';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const numberInputRecipe = sva({
  slots: ['root', 'label', 'control', 'input', 'incrementTrigger', 'decrementTrigger'],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    control: {
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      overflow: 'hidden',
      bg: 'bg.canvas',
    },
    input: {
      h: '9',
      px: '3',
      fontFamily: 'mono',
      fontSize: 'sm',
      color: 'fg.default',
      bg: 'transparent',
      border: 'none',
      _focusVisible: { outline: 'none' },
    },
    incrementTrigger: {
      px: '2.5',
      bg: 'bg.panel',
      color: 'fg.muted',
      borderLeftWidth: '1px',
      borderLeftStyle: 'solid',
      borderLeftColor: 'border.default',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'accent.hover' },
    },
    decrementTrigger: {
      px: '2.5',
      bg: 'bg.panel',
      color: 'fg.muted',
      borderLeftWidth: '1px',
      borderLeftStyle: 'solid',
      borderLeftColor: 'border.default',
      borderTopWidth: '1px',
      borderTopStyle: 'solid',
      borderTopColor: 'border.default',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'accent.hover' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(numberInputRecipe);

const Root = withProvider(ArkNumberInput.Root, 'root');
const Label = withContext(ArkNumberInput.Label, 'label');
const Control = withContext(ArkNumberInput.Control, 'control');
const Input = withContext(ArkNumberInput.Input, 'input');
const IncrementTrigger = withContext(ArkNumberInput.IncrementTrigger, 'incrementTrigger');
const DecrementTrigger = withContext(ArkNumberInput.DecrementTrigger, 'decrementTrigger');

export type NumberInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const NumberInput = {
  Root,
  Label,
  Control,
  Input,
  IncrementTrigger,
  DecrementTrigger,
};
`})))()}n();export{t as default};