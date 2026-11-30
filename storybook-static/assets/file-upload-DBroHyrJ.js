import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { FileUpload as ArkFileUpload } from '@ark-ui/react/file-upload';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const fileUploadRecipe = sva({
  slots: [
    'root',
    'label',
    'dropzone',
    'trigger',
    'itemGroup',
    'item',
    'itemName',
    'itemSizeText',
    'itemDeleteTrigger',
    'clearTrigger',
  ],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '2.5', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.default' },
    dropzone: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2',
      p: '5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'dashed',
      borderColor: 'border.strong',
      bg: 'bg.canvas',
      color: 'fg.muted',
      fontSize: 'xs',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'border-color 140ms ease, background-color 140ms ease',
      '&[data-dragging]': { borderColor: 'accent.default', bg: 'accent.subtle' },
    },
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.5',
      px: '3',
      py: '1.5',
      borderRadius: 'md',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
      color: 'fg.strong',
      fontSize: 'xs',
      fontWeight: '600',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
    },
    itemGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '3',
      px: '3',
      py: '2',
      borderRadius: 'sm',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      bg: 'bg.panel',
    },
    itemName: {
      fontSize: 'xs',
      fontWeight: '500',
      color: 'fg.strong',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
    itemSizeText: {
      fontFamily: 'mono',
      fontSize: '2xs',
      color: 'fg.muted',
      fontVariantNumeric: 'tabular-nums',
    },
    itemDeleteTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      p: '1',
      borderRadius: 'xs',
      color: 'fg.muted',
      bg: 'transparent',
      border: 'none',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'danger.fg' },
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

const { withProvider, withContext } = createSlotRecipeContext(fileUploadRecipe);

const Root = withProvider(ArkFileUpload.Root, 'root');
const Label = withContext(ArkFileUpload.Label, 'label');
const Dropzone = withContext(ArkFileUpload.Dropzone, 'dropzone');
const Trigger = withContext(ArkFileUpload.Trigger, 'trigger');
const ItemGroup = withContext(ArkFileUpload.ItemGroup, 'itemGroup');
const Item = withContext(ArkFileUpload.Item, 'item');
const ItemName = withContext(ArkFileUpload.ItemName, 'itemName');
const ItemSizeText = withContext(ArkFileUpload.ItemSizeText, 'itemSizeText');
const ItemDeleteTrigger = withContext(ArkFileUpload.ItemDeleteTrigger, 'itemDeleteTrigger');
const ClearTrigger = withContext(ArkFileUpload.ClearTrigger, 'clearTrigger');

export type FileUploadRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const FileUpload = {
  Root,
  Label,
  Dropzone,
  Trigger,
  ItemGroup,
  Item,
  ItemName,
  ItemSizeText,
  ItemDeleteTrigger,
  ClearTrigger,
  Context: ArkFileUpload.Context,
  HiddenInput: ArkFileUpload.HiddenInput,
};
`})))()}n();export{t as default};