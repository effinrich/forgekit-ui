import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { SignaturePad as ArkSignaturePad } from '@ark-ui/react/signature-pad';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const signaturePadRecipe = sva({
  slots: ['root', 'label', 'control', 'segment', 'guide', 'clearTrigger'],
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
    control: {
      position: 'relative',
      h: '32',
      width: '100%',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.canvas',
      overflow: 'hidden',
      cursor: 'crosshair',
      touchAction: 'none',
    },
    segment: {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      fill: 'fg.strong',
    },
    guide: {
      position: 'absolute',
      left: '4',
      right: '4',
      bottom: '6',
      borderBottomWidth: '1px',
      borderBottomStyle: 'dashed',
      borderBottomColor: 'border.strong',
      pointerEvents: 'none',
    },
    clearTrigger: {
      position: 'absolute',
      top: '2',
      right: '2',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1',
      px: '2',
      py: '1',
      borderRadius: 'sm',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.muted',
      fontSize: '2xs',
      fontWeight: '600',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'fg.strong' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(signaturePadRecipe);

const Root = withProvider(ArkSignaturePad.Root, 'root');
const Label = withContext(ArkSignaturePad.Label, 'label');
const Control = withContext(ArkSignaturePad.Control, 'control');
const Segment = withContext(ArkSignaturePad.Segment, 'segment');
const Guide = withContext(ArkSignaturePad.Guide, 'guide');
const ClearTrigger = withContext(ArkSignaturePad.ClearTrigger, 'clearTrigger');

export type SignaturePadRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const SignaturePad = {
  Root,
  Label,
  Control,
  Segment,
  Guide,
  ClearTrigger,
  Context: ArkSignaturePad.Context,
  HiddenInput: ArkSignaturePad.HiddenInput,
};
`})))()}n();export{t as default};