import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { PasswordInput as ArkPasswordInput } from '@ark-ui/react/password-input';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const passwordInputRecipe = sva({
  slots: ['root', 'label', 'control', 'input', 'visibilityTrigger', 'indicator'],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    control: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      bg: 'bg.canvas',
      _focusWithin: { borderColor: 'accent.default' },
    },
    input: {
      flex: '1',
      h: '9',
      px: '3',
      pr: '9',
      fontSize: 'sm',
      color: 'fg.default',
      bg: 'transparent',
      border: 'none',
      _focusVisible: { outline: 'none' },
      _placeholder: { color: 'fg.subtle' },
    },
    visibilityTrigger: {
      position: 'absolute',
      right: '1.5',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '7',
      w: '7',
      borderRadius: 'sm',
      bg: 'transparent',
      border: 'none',
      color: 'fg.muted',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'fg.strong' },
    },
    indicator: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(passwordInputRecipe);

const Root = withProvider(ArkPasswordInput.Root, 'root');
const Label = withContext(ArkPasswordInput.Label, 'label');
const Control = withContext(ArkPasswordInput.Control, 'control');
const Input = withContext(ArkPasswordInput.Input, 'input');
const VisibilityTrigger = withContext(ArkPasswordInput.VisibilityTrigger, 'visibilityTrigger');
const Indicator = withContext(ArkPasswordInput.Indicator, 'indicator');

export type PasswordInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const PasswordInput = {
  Root,
  Label,
  Control,
  Input,
  VisibilityTrigger,
  Indicator,
};
`})))()}n();export{t as default};