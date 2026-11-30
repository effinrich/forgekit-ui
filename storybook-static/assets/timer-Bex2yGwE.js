import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Timer as ArkTimer } from '@ark-ui/react/timer';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const timerRecipe = sva({
  slots: ['root', 'area', 'item', 'separator', 'control', 'actionTrigger'],
  base: {
    root: {
      display: 'inline-flex',
      flexDirection: 'column',
      gap: '3',
    },
    area: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
      px: '3.5',
      py: '2.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.canvas',
      fontFamily: 'mono',
      fontVariantNumeric: 'tabular-nums',
    },
    item: {
      minW: '8',
      textAlign: 'center',
      fontSize: 'xl',
      fontWeight: '700',
      color: 'fg.strong',
      lineHeight: '1',
    },
    separator: {
      fontSize: 'lg',
      fontWeight: '600',
      color: 'fg.subtle',
      lineHeight: '1',
    },
    control: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2',
    },
    actionTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1.5',
      h: '8',
      px: '3',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.default',
      fontSize: 'xs',
      fontWeight: '600',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', borderColor: 'border.strong', color: 'fg.strong' },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '2px',
      },
      '&[hidden]': { display: 'none' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(timerRecipe);

const Root = withProvider(ArkTimer.Root, 'root');
const Area = withContext(ArkTimer.Area, 'area');
const Item = withContext(ArkTimer.Item, 'item');
const Separator = withContext(ArkTimer.Separator, 'separator');
const Control = withContext(ArkTimer.Control, 'control');
const ActionTrigger = withContext(ArkTimer.ActionTrigger, 'actionTrigger');

export type TimerRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Timer = {
  Root,
  Area,
  Item,
  Separator,
  Control,
  ActionTrigger,
  Context: ArkTimer.Context,
};
`})))()}n();export{t as default};