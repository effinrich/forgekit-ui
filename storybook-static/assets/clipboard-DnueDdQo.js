import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Clipboard as ArkClipboard } from '@ark-ui/react/clipboard';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const clipboardRecipe = sva({
  slots: ['root', 'label', 'control', 'input', 'trigger', 'indicator'],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    control: { display: 'flex', alignItems: 'center', gap: '1.5' },
    input: {
      flex: '1',
      h: '9',
      px: '3',
      fontFamily: 'mono',
      fontSize: 'xs',
      color: 'fg.default',
      bg: 'bg.canvas',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
    },
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1.5',
      h: '9',
      px: '3',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.strong',
      fontSize: 'xs',
      fontWeight: '600',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
      _focusVisible: { outline: '2px solid', outlineColor: 'accent.default', outlineOffset: '2px' },
    },
    indicator: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(clipboardRecipe);

const Root = withProvider(ArkClipboard.Root, 'root');
const Label = withContext(ArkClipboard.Label, 'label');
const Control = withContext(ArkClipboard.Control, 'control');
const Input = withContext(ArkClipboard.Input, 'input');
const Trigger = withContext(ArkClipboard.Trigger, 'trigger');
const Indicator = withContext(ArkClipboard.Indicator, 'indicator');

export type ClipboardRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Clipboard = {
  Root,
  Label,
  Control,
  Input,
  Trigger,
  Indicator,
};
`})))()}n();export{t as default};