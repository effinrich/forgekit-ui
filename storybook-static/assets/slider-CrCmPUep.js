import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Slider as ArkSlider } from '@ark-ui/react/slider';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const sliderRecipe = sva({
  slots: ['root', 'label', 'valueText', 'control', 'track', 'range', 'thumb'],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '2', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    valueText: { fontFamily: 'mono', fontSize: 'xs', color: 'accent.hover' },
    control: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      h: '5',
      userSelect: 'none',
      touchAction: 'none',
    },
    track: {
      flex: '1',
      h: '1.5',
      borderRadius: 'full',
      bg: 'bg.muted',
      overflow: 'hidden',
    },
    range: {
      h: '100%',
      bg: 'accent.default',
    },
    thumb: {
      w: '4',
      h: '4',
      borderRadius: 'sm',
      bg: 'accent.default',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'accent.hover',
      cursor: 'grab',
      _focusVisible: {
        outlineWidth: '2px',
        outlineStyle: 'solid',
        outlineColor: 'accent.default',
        outlineOffset: '2px',
      },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(sliderRecipe);

const Root = withProvider(ArkSlider.Root, 'root');
const Label = withContext(ArkSlider.Label, 'label');
const ValueText = withContext(ArkSlider.ValueText, 'valueText');
const Control = withContext(ArkSlider.Control, 'control');
const Track = withContext(ArkSlider.Track, 'track');
const Range = withContext(ArkSlider.Range, 'range');
const Thumb = withContext(ArkSlider.Thumb, 'thumb');

export type SliderRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Slider = {
  Root,
  Label,
  ValueText,
  Control,
  Track,
  Range,
  Thumb,
  HiddenInput: ArkSlider.HiddenInput,
};
`})))()}n();export{t as default};