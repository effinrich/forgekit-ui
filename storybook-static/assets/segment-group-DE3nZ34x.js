import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { SegmentGroup as ArkSegmentGroup } from '@ark-ui/react/segment-group';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const segmentGroupRecipe = sva({
  slots: ['root', 'label', 'indicator', 'item', 'itemText', 'itemControl'],
  base: {
    root: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      p: '1',
      bg: 'bg.canvas',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      gap: '1',
    },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.muted', mr: '2' },
    indicator: {
      bg: 'bg.subtle',
      borderRadius: 'sm',
      zIndex: 0,
    },
    item: {
      position: 'relative',
      zIndex: 1,
      px: '3',
      py: '1.5',
      borderRadius: 'sm',
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.muted',
      cursor: 'pointer',
      '&[data-state="checked"]': {
        bg: 'accent.subtle',
        color: 'accent.hover',
      },
    },
    itemText: { userSelect: 'none' },
    itemControl: { display: 'none' },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(segmentGroupRecipe);

const Root = withProvider(ArkSegmentGroup.Root, 'root');
const Label = withContext(ArkSegmentGroup.Label, 'label');
const Indicator = withContext(ArkSegmentGroup.Indicator, 'indicator');
const Item = withContext(ArkSegmentGroup.Item, 'item');
const ItemText = withContext(ArkSegmentGroup.ItemText, 'itemText');
const ItemControl = withContext(ArkSegmentGroup.ItemControl, 'itemControl');

export type SegmentGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const SegmentGroup = {
  Root,
  Label,
  Indicator,
  Item,
  ItemText,
  ItemControl,
  ItemHiddenInput: ArkSegmentGroup.ItemHiddenInput,
};
`})))()}n();export{t as default};