import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const statRecipe = sva({
  slots: ['root', 'label', 'valueRow', 'valueText', 'unit', 'helpText', 'trend'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5',
      p: '4',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
    },
    label: {
      fontFamily: 'mono',
      fontSize: '2xs',
      fontWeight: '600',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'fg.subtle',
      margin: '0',
    },
    valueRow: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '2',
      flexWrap: 'wrap',
    },
    valueText: {
      fontFamily: 'mono',
      fontSize: '2xl',
      fontWeight: '700',
      lineHeight: '1.1',
      color: 'fg.strong',
      fontVariantNumeric: 'tabular-nums',
      margin: '0',
    },
    unit: {
      fontFamily: 'mono',
      fontSize: 'xs',
      color: 'fg.muted',
    },
    helpText: {
      fontSize: 'xs',
      color: 'fg.muted',
      margin: '0',
    },
    trend: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1',
      px: '1.5',
      py: '0.5',
      borderRadius: 'sm',
      fontFamily: 'mono',
      fontSize: '2xs',
      fontWeight: '600',
      fontVariantNumeric: 'tabular-nums',
      '&[data-trend="up"]': {
        bg: 'status.emerald.bg',
        color: 'status.emerald.fg',
      },
      '&[data-trend="down"]': {
        bg: 'status.crimson.bg',
        color: 'status.crimson.fg',
      },
      '&[data-trend="neutral"]': {
        bg: 'bg.subtle',
        color: 'fg.muted',
      },
    },
  },
  variants: {
    variant: {
      outline: {
        root: { bg: 'bg.panel', borderColor: 'border.default' },
      },
      subtle: {
        root: { bg: 'bg.subtle', borderColor: 'border.subtle' },
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(statRecipe);

const Root = withProvider(ark.dl, 'root');
const Label = withContext(ark.dt, 'label');
const ValueRow = withContext(ark.dd, 'valueRow');
const ValueText = withContext(ark.span, 'valueText');
const Unit = withContext(ark.span, 'unit');
const HelpText = withContext(ark.dd, 'helpText');
const Trend = withContext(ark.span, 'trend');

export type StatRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Stat = {
  Root,
  Label,
  ValueRow,
  ValueText,
  Unit,
  HelpText,
  Trend,
};
`})))()}n();export{t as default};