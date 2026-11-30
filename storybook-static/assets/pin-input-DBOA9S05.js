import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { PinInput as ArkPinInput } from '@ark-ui/react/pin-input';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const pinInputRecipe = sva({
  slots: ['root', 'label', 'control', 'input'],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    control: { display: 'flex', alignItems: 'center', gap: '2' },
    input: {
      w: '10',
      h: '10',
      textAlign: 'center',
      fontFamily: 'mono',
      fontSize: 'md',
      fontWeight: '600',
      color: 'fg.strong',
      bg: 'bg.canvas',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      _focusVisible: { outline: 'none', borderColor: 'accent.default' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(pinInputRecipe);

const Root = withProvider(ArkPinInput.Root, 'root');
const Label = withContext(ArkPinInput.Label, 'label');
const Control = withContext(ArkPinInput.Control, 'control');
const Input = withContext(ArkPinInput.Input, 'input');

export type PinInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const PinInput = {
  Root,
  Label,
  Control,
  Input,
  HiddenInput: ArkPinInput.HiddenInput,
};
`})))()}n();export{t as default};