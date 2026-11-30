import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Editable as ArkEditable } from '@ark-ui/react/editable';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const editableRecipe = sva({
  slots: [
    'root',
    'label',
    'area',
    'preview',
    'input',
    'control',
    'editTrigger',
    'submitTrigger',
    'cancelTrigger',
  ],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    area: {
      display: 'flex',
      alignItems: 'center',
      minH: '9',
      px: '2.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.canvas',
      _focusWithin: { borderColor: 'accent.default' },
    },
    preview: {
      fontSize: 'sm',
      color: 'fg.strong',
      width: '100%',
      cursor: 'text',
    },
    input: {
      fontSize: 'sm',
      color: 'fg.strong',
      bg: 'transparent',
      border: 'none',
      width: '100%',
      _focusVisible: { outline: 'none' },
    },
    control: {
      display: 'flex',
      alignItems: 'center',
      gap: '2',
    },
    editTrigger: {
      px: '2.5',
      py: '1',
      borderRadius: 'sm',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.default',
      fontSize: 'xs',
      fontWeight: '500',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle' },
    },
    submitTrigger: {
      px: '2.5',
      py: '1',
      borderRadius: 'sm',
      border: 'none',
      bg: 'accent.default',
      color: 'accent.fg',
      fontSize: 'xs',
      fontWeight: '600',
      cursor: 'pointer',
      _hover: { bg: 'accent.hover' },
    },
    cancelTrigger: {
      px: '2.5',
      py: '1',
      borderRadius: 'sm',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.muted',
      fontSize: 'xs',
      fontWeight: '500',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'fg.default' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(editableRecipe);

const Root = withProvider(ArkEditable.Root, 'root');
const Label = withContext(ArkEditable.Label, 'label');
const Area = withContext(ArkEditable.Area, 'area');
const Preview = withContext(ArkEditable.Preview, 'preview');
const Input = withContext(ArkEditable.Input, 'input');
const Control = withContext(ArkEditable.Control, 'control');
const EditTrigger = withContext(ArkEditable.EditTrigger, 'editTrigger');
const SubmitTrigger = withContext(ArkEditable.SubmitTrigger, 'submitTrigger');
const CancelTrigger = withContext(ArkEditable.CancelTrigger, 'cancelTrigger');

export type EditableRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Editable = {
  Root,
  Label,
  Area,
  Preview,
  Input,
  Control,
  EditTrigger,
  SubmitTrigger,
  CancelTrigger,
  Context: ArkEditable.Context,
};
`})))()}n();export{t as default};