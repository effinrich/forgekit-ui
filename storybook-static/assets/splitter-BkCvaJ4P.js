import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Splitter as ArkSplitter } from '@ark-ui/react/splitter';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const splitterRecipe = sva({
  slots: ['root', 'panel', 'resizeTrigger'],
  base: {
    root: {
      display: 'flex',
      width: '100%',
      minH: '32',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      overflow: 'hidden',
      bg: 'bg.panel',
    },
    panel: {
      p: '4',
      fontSize: 'xs',
      color: 'fg.default',
      overflow: 'auto',
    },
    resizeTrigger: {
      w: '1.5',
      bg: 'border.default',
      cursor: 'col-resize',
      transition: 'background-color 150ms ease',
      _hover: { bg: 'accent.default' },
      '&[data-dragging]': { bg: 'accent.hover' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(splitterRecipe);

const Root = withProvider(ArkSplitter.Root, 'root');
const Panel = withContext(ArkSplitter.Panel, 'panel');
const ResizeTrigger = withContext(ArkSplitter.ResizeTrigger, 'resizeTrigger');

export type SplitterRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Splitter = {
  Root,
  Panel,
  ResizeTrigger,
};
`})))()}n();export{t as default};