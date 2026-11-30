import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { DateInput as ArkDateInput } from '@ark-ui/react/date-input';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const dateInputRecipe = sva({
  slots: ['root', 'label', 'control', 'segmentGroup', 'segment'],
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
      display: 'inline-flex',
      alignItems: 'center',
      h: '9',
      px: '3',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.canvas',
      _focusWithin: {
        borderColor: 'accent.default',
        boxShadow: '0 0 0 1px var(--colors-accent-default)',
      },
    },
    segmentGroup: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5',
      fontFamily: 'mono',
      fontSize: 'sm',
      fontVariantNumeric: 'tabular-nums',
      color: 'fg.strong',
    },
    segment: {
      px: '1',
      py: '0.5',
      borderRadius: 'xs',
      outline: 'none',
      '&[data-placeholder-shown]': {
        color: 'fg.subtle',
      },
      '&[data-type="literal"]': {
        px: '0',
        color: 'fg.subtle',
      },
      _focus: {
        bg: 'accent.default',
        color: 'accent.fg',
      },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(dateInputRecipe);

const Root = withProvider(ArkDateInput.Root, 'root');
const Label = withContext(ArkDateInput.Label, 'label');
const Control = withContext(ArkDateInput.Control, 'control');
const SegmentGroup = withContext(ArkDateInput.SegmentGroup, 'segmentGroup');
const Segment = withContext(ArkDateInput.Segment, 'segment');

export type DateInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const DateInput = {
  Root,
  Label,
  Control,
  SegmentGroup,
  Segment,
  Context: ArkDateInput.Context,
  SegmentContext: ArkDateInput.SegmentContext,
  HiddenInput: ArkDateInput.HiddenInput,
};
`})))()}n();export{t as default};