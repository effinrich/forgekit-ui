import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Checkbox as ArkCheckbox } from '@ark-ui/react/checkbox';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const checkboxRecipe = sva({
  slots: ['root', 'control', 'indicator', 'label'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2.5',
      cursor: 'pointer',
      userSelect: 'none',
      '&[data-disabled]': { opacity: 0.45, cursor: 'not-allowed' },
    },
    control: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      w: '4',
      h: '4',
      borderRadius: 'sm',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      bg: 'bg.canvas',
      color: 'accent.fg',
      transitionProperty: 'background-color, border-color',
      transitionDuration: '150ms',
      '&[data-state="checked"]': {
        bg: 'accent.default',
        borderColor: 'accent.default',
      },
      '&[data-focus]': {
        outlineWidth: '2px',
        outlineStyle: 'solid',
        outlineColor: 'accent.default',
        outlineOffset: '2px',
      },
    },
    indicator: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      fontSize: 'sm',
      color: 'fg.default',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(checkboxRecipe);

const Root = withProvider(ArkCheckbox.Root, 'root');
const Control = withContext(ArkCheckbox.Control, 'control');
const Indicator = withContext(ArkCheckbox.Indicator, 'indicator');
const Label = withContext(ArkCheckbox.Label, 'label');

export type CheckboxRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Checkbox = {
  Root,
  Control,
  Indicator,
  Label,
  HiddenInput: ArkCheckbox.HiddenInput,
};
`})))()}n();export{t as default};