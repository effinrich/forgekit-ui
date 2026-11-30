import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { TagsInput as ArkTagsInput } from '@ark-ui/react/tags-input';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const tagsInputRecipe = sva({
  slots: [
    'root',
    'label',
    'control',
    'item',
    'itemPreview',
    'itemText',
    'itemInput',
    'itemDeleteTrigger',
    'input',
    'clearTrigger',
  ],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '1.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    control: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: '1.5',
      minH: '9',
      px: '2',
      py: '1.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.canvas',
      _focusWithin: { borderColor: 'accent.default' },
    },
    item: { display: 'inline-flex', alignItems: 'center' },
    itemPreview: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1',
      px: '2',
      py: '0.5',
      borderRadius: 'sm',
      bg: 'bg.subtle',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      fontSize: 'xs',
      color: 'fg.strong',
      '&[data-highlighted]': { borderColor: 'accent.default', bg: 'accent.subtle' },
      '&[hidden]': { display: 'none' },
    },
    itemText: { fontFamily: 'mono', fontSize: '2xs' },
    itemInput: {
      fontSize: 'xs',
      color: 'fg.default',
      bg: 'transparent',
      border: 'none',
      outline: 'none',
      width: '20',
      '&[hidden]': { display: 'none' },
    },
    itemDeleteTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'fg.muted',
      bg: 'transparent',
      border: 'none',
      cursor: 'pointer',
      p: '0.5',
      _hover: { color: 'danger.fg' },
    },
    input: {
      flex: '1',
      minW: '24',
      fontSize: 'xs',
      color: 'fg.default',
      bg: 'transparent',
      border: 'none',
      px: '1',
      _focusVisible: { outline: 'none' },
      _placeholder: { color: 'fg.subtle' },
    },
    clearTrigger: {
      alignSelf: 'flex-start',
      fontSize: 'xs',
      color: 'fg.muted',
      bg: 'transparent',
      border: 'none',
      cursor: 'pointer',
      _hover: { color: 'fg.strong' },
    },
  },
});

const { withProvider, withContext } = createSlotRecipeContext(tagsInputRecipe);

const Root = withProvider(ArkTagsInput.Root, 'root');
const Label = withContext(ArkTagsInput.Label, 'label');
const Control = withContext(ArkTagsInput.Control, 'control');
const Item = withContext(ArkTagsInput.Item, 'item');
const ItemPreview = withContext(ArkTagsInput.ItemPreview, 'itemPreview');
const ItemText = withContext(ArkTagsInput.ItemText, 'itemText');
const ItemInput = withContext(ArkTagsInput.ItemInput, 'itemInput');
const ItemDeleteTrigger = withContext(ArkTagsInput.ItemDeleteTrigger, 'itemDeleteTrigger');
const Input = withContext(ArkTagsInput.Input, 'input');
const ClearTrigger = withContext(ArkTagsInput.ClearTrigger, 'clearTrigger');

export type TagsInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const TagsInput = {
  Root,
  Label,
  Control,
  Item,
  ItemPreview,
  ItemText,
  ItemInput,
  ItemDeleteTrigger,
  Input,
  ClearTrigger,
  Context: ArkTagsInput.Context,
  HiddenInput: ArkTagsInput.HiddenInput,
};
`})))()}n();export{t as default};