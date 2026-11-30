import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Field as ArkField } from '@ark-ui/react/field';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const fieldRecipe = sva({
  slots: ['root', 'label', 'input', 'helperText', 'errorText'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5',
      width: '100%',
    },
    label: {
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.default',
    },
    input: {
      width: '100%',
      h: '9',
      px: '3',
      fontSize: 'sm',
      color: 'fg.default',
      bg: 'bg.canvas',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      _focusVisible: { outline: 'none', borderColor: 'accent.default' },
      '&[data-invalid]': { borderColor: 'danger.default' },
    },
    helperText: {
      fontSize: 'xs',
      color: 'fg.muted',
    },
    errorText: {
      fontSize: 'xs',
      color: 'danger.fg',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(fieldRecipe);

const Root = withProvider(ArkField.Root, 'root');
const Label = withContext(ArkField.Label, 'label');
const FieldInput = withContext(ArkField.Input, 'input');
const HelperText = withContext(ArkField.HelperText, 'helperText');
const ErrorText = withContext(ArkField.ErrorText, 'errorText');

export type FieldRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Field = {
  Root,
  Label,
  Input: FieldInput,
  HelperText,
  ErrorText,
};
`})))()}n();export{t as default};