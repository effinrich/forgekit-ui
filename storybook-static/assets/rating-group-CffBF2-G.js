import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { RatingGroup as ArkRatingGroup } from '@ark-ui/react/rating-group';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const ratingGroupRecipe = sva({
  slots: ['root', 'label', 'control', 'item'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5',
    },
    label: {
      fontSize: 'xs',
      fontWeight: '600',
      color: 'fg.default',
    },
    control: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1',
    },
    item: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'fg.subtle',
      cursor: 'pointer',
      borderRadius: 'xs',
      transitionProperty: 'color, transform',
      transitionDuration: '120ms',
      '&[data-highlighted]': {
        color: 'status.amber.fg',
      },
      _hover: {
        transform: 'scale(1.1)',
      },
      _focusVisible: {
        outline: '2px solid',
        outlineColor: 'accent.default',
        outlineOffset: '2px',
      },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(ratingGroupRecipe);

const Root = withProvider(ArkRatingGroup.Root, 'root');
const Label = withContext(ArkRatingGroup.Label, 'label');
const Control = withContext(ArkRatingGroup.Control, 'control');
const Item = withContext(ArkRatingGroup.Item, 'item');

export type RatingGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const RatingGroup = {
  Root,
  Label,
  Control,
  Item,
  Context: ArkRatingGroup.Context,
  ItemContext: ArkRatingGroup.ItemContext,
  HiddenInput: ArkRatingGroup.HiddenInput,
};
`})))()}n();export{t as default};