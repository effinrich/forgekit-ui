import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Progress as ArkProgress } from '@ark-ui/react/progress';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const progressRecipe = sva({
  slots: ['root', 'label', 'valueText', 'track', 'range'],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    valueText: { fontFamily: 'mono', fontSize: 'xs', color: 'accent.hover' },
    track: {
      width: '100%',
      h: '2',
      bg: 'bg.muted',
      borderRadius: 'sm',
      overflow: 'hidden',
    },
    range: {
      h: '100%',
      bg: 'accent.default',
      transition: 'width 180ms ease',
    },
  },
  variants: {
    tone: {
      accent: { range: { bg: 'accent.default' } },
      warning: { range: { bg: 'status.warning' } },
      danger: { range: { bg: 'status.danger' } },
    },
  },
  defaultVariants: {
    tone: 'accent',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(progressRecipe);

const Root = withProvider(ArkProgress.Root, 'root');
const Label = withContext(ArkProgress.Label, 'label');
const ValueText = withContext(ArkProgress.ValueText, 'valueText');
const Track = withContext(ArkProgress.Track, 'track');
const Range = withContext(ArkProgress.Range, 'range');

export type ProgressRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Progress = {
  Root,
  Label,
  ValueText,
  Track,
  Range,
};
`})))()}n();export{t as default};