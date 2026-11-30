import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Switch as ArkSwitch } from '@ark-ui/react/switch';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const switchRecipe = sva({
  slots: ['root', 'control', 'thumb', 'label'],
  base: {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2.5',
      cursor: 'pointer',
      userSelect: 'none',
    },
    control: {
      display: 'inline-flex',
      alignItems: 'center',
      w: '10',
      h: '5',
      p: '0.5',
      borderRadius: 'full',
      bg: 'bg.muted',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.strong',
      transitionProperty: 'background-color, border-color',
      transitionDuration: '150ms',
      '&[data-state="checked"]': {
        bg: 'accent.default',
        borderColor: 'accent.default',
      },
    },
    thumb: {
      w: '3.5',
      h: '3.5',
      borderRadius: 'full',
      bg: 'fg.strong',
      transitionProperty: 'transform',
      transitionDuration: '150ms',
      '&[data-state="checked"]': {
        transform: 'translateX(18px)',
        bg: 'accent.fg',
      },
    },
    label: {
      fontSize: 'sm',
      color: 'fg.default',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(switchRecipe);

const Root = withProvider(ArkSwitch.Root, 'root');
const Control = withContext(ArkSwitch.Control, 'control');
const Thumb = withContext(ArkSwitch.Thumb, 'thumb');
const Label = withContext(ArkSwitch.Label, 'label');

export type SwitchRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Switch = {
  Root,
  Control,
  Thumb,
  Label,
  HiddenInput: ArkSwitch.HiddenInput,
};
`})))()}n();export{t as default};