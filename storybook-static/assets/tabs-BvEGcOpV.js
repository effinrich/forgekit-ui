import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Tabs as ArkTabs } from '@ark-ui/react/tabs';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const tabsRecipe = sva({
  slots: ['root', 'list', 'trigger', 'content', 'indicator'],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '3', width: '100%' },
    list: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: '1',
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.default',
    },
    trigger: {
      px: '3',
      py: '2',
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.muted',
      bg: 'transparent',
      border: 'none',
      borderBottomWidth: '2px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'transparent',
      cursor: 'pointer',
      _hover: { color: 'fg.default' },
      '&[data-selected]': {
        color: 'accent.hover',
        borderBottomColor: 'accent.default',
      },
    },
    content: {
      fontSize: 'sm',
      color: 'fg.default',
      p: '3',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
    },
    indicator: {
      bg: 'accent.default',
      height: '2px',
      bottom: '0',
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(tabsRecipe);

const Root = withProvider(ArkTabs.Root, 'root');
const List = withContext(ArkTabs.List, 'list');
const Trigger = withContext(ArkTabs.Trigger, 'trigger');
const Content = withContext(ArkTabs.Content, 'content');
const Indicator = withContext(ArkTabs.Indicator, 'indicator');

export type TabsRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Tabs = {
  Root,
  List,
  Trigger,
  Content,
  Indicator,
};
`})))()}n();export{t as default};