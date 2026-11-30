import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Popover as ArkPopover } from '@ark-ui/react/popover';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const popoverRecipe = sva({
  slots: ['trigger', 'positioner', 'content', 'title', 'description', 'closeTrigger'],
  base: {
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2',
      px: '3',
      py: '1.5',
      fontSize: 'xs',
      fontWeight: '600',
      borderRadius: 'md',
      bg: 'bg.panel',
      color: 'fg.default',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', borderColor: 'border.strong' },
    },
    positioner: { zIndex: 50 },
    content: {
      position: 'relative',
      width: '280px',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      p: '4',
      color: 'fg.default',
      '&[hidden], &[data-state="closed"]': { display: 'none' },
    },
    title: {
      fontFamily: 'heading',
      fontSize: 'sm',
      fontWeight: '600',
      color: 'fg.strong',
      mb: '1',
    },
    description: {
      fontSize: 'xs',
      color: 'fg.muted',
      lineHeight: '1.5',
    },
    closeTrigger: {
      position: 'absolute',
      top: '2',
      right: '2',
      p: '1',
      borderRadius: 'sm',
      color: 'fg.muted',
      bg: 'transparent',
      border: 'none',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle', color: 'fg.strong' },
    },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(popoverRecipe);

const Root = withRootProvider(ArkPopover.Root);
const Trigger = withContext(ArkPopover.Trigger, 'trigger');
const Positioner = withContext(ArkPopover.Positioner, 'positioner');
const Content = withContext(ArkPopover.Content, 'content');
const Title = withContext(ArkPopover.Title, 'title');
const Description = withContext(ArkPopover.Description, 'description');
const CloseTrigger = withContext(ArkPopover.CloseTrigger, 'closeTrigger');

export type PopoverRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const Popover = {
  Root,
  Trigger,
  Positioner,
  Content,
  Title,
  Description,
  CloseTrigger,
};
`})))()}n();export{t as default};