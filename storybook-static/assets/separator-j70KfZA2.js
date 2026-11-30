import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { ark } from '@ark-ui/react/factory';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const separatorRecipe = sva({
  slots: ['root', 'line', 'label'],
  base: {
    root: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '3',
    },
    line: {
      flex: '1',
      border: 'none',
      margin: '0',
    },
    label: {
      fontFamily: 'mono',
      fontSize: '2xs',
      fontWeight: '600',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'fg.subtle',
      whiteSpace: 'nowrap',
    },
  },
  variants: {
    orientation: {
      horizontal: {
        root: { width: '100%', flexDirection: 'row' },
        line: { height: '1px', width: '100%' },
      },
      vertical: {
        root: { height: '100%', minH: '4', flexDirection: 'column' },
        line: { width: '1px', height: '100%' },
      },
    },
    tone: {
      subtle: {
        line: { bg: 'border.subtle' },
      },
      default: {
        line: { bg: 'border.default' },
      },
      strong: {
        line: { bg: 'border.strong' },
      },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    tone: 'default',
  },
});

const { withProvider, withContext } = createSlotRecipeContext(separatorRecipe);

const Root = withProvider(ark.div, 'root');
const Line = withContext(ark.hr, 'line');
const Label = withContext(ark.span, 'label');

export type SeparatorRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Separator = {
  Root,
  Line,
  Label,
};
`})))()}n();export{t as default};