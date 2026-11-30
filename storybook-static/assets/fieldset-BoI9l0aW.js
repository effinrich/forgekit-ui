import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Fieldset as ArkFieldset } from '@ark-ui/react/fieldset';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const fieldsetRecipe = sva({
  slots: ['root', 'legend', 'helperText', 'errorText'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '3',
      p: '4',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      bg: 'bg.panel',
      width: '100%',
    },
    legend: {
      fontFamily: 'heading',
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.strong',
      px: '1',
    },
    helperText: {
      fontSize: 'xs',
      color: 'fg.muted',
    },
    errorText: {
      fontSize: 'xs',
      color: 'danger.fg',
      fontWeight: '500',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(fieldsetRecipe);

const Root = withProvider(ArkFieldset.Root, 'root');
const Legend = withContext(ArkFieldset.Legend, 'legend');
const HelperText = withContext(ArkFieldset.HelperText, 'helperText');
const ErrorText = withContext(ArkFieldset.ErrorText, 'errorText');

export type FieldsetRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Fieldset = {
  Root,
  Legend,
  HelperText,
  ErrorText,
};
`})))()}n();export{t as default};