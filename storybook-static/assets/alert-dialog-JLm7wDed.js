import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import { Dialog as ArkDialog } from '@ark-ui/react/dialog';
import { sva } from 'styled-system/css';
import { createSlotRecipeContext, type ComponentProps } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const alertDialogRecipe = sva({
  slots: [
    'trigger',
    'backdrop',
    'positioner',
    'content',
    'title',
    'description',
    'footer',
    'cancelTrigger',
    'actionTrigger',
  ],
  base: {
    trigger: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2',
      px: '3.5',
      py: '2',
      fontSize: 'xs',
      fontWeight: '600',
      borderRadius: 'md',
      bg: 'danger.default',
      color: 'accent.fg',
      border: 'none',
      cursor: 'pointer',
      _hover: { opacity: '0.92' },
    },
    backdrop: {
      position: 'fixed',
      inset: '0',
      bg: 'bg.backdrop',
      zIndex: 50,
      '&[data-state="open"]': { animation: 'overlayFadeIn 180ms ease-out' },
      '&[data-state="closed"]': { animation: 'overlayFadeOut 150ms ease-in forwards' },
      '&[hidden]': { display: 'none' },
    },
    positioner: {
      position: 'fixed',
      inset: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      p: '4',
      zIndex: 51,
      pointerEvents: 'none',
      '&[hidden]': { display: 'none' },
    },
    content: {
      position: 'relative',
      pointerEvents: 'auto',
      width: '100%',
      maxW: 'md',
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      boxShadow: 'elevated',
      p: '5',
      color: 'fg.default',
      '&[data-state="open"]': {
        animation: 'dialogPopIn 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      },
      '&[data-state="closed"]': {
        animation: 'dialogPopOut 140ms cubic-bezier(0.4, 0, 1, 1) forwards',
      },
      '&[hidden]': { display: 'none' },
    },
    title: {
      fontFamily: 'heading',
      fontSize: 'md',
      fontWeight: '600',
      color: 'fg.strong',
    },
    description: {
      mt: '2',
      fontSize: 'sm',
      color: 'fg.muted',
      lineHeight: '1.5',
    },
    footer: {
      mt: '5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: '2.5',
    },
    cancelTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      px: '3.5',
      py: '2',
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
    actionTrigger: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      px: '3.5',
      py: '2',
      fontSize: 'xs',
      fontWeight: '600',
      borderRadius: 'md',
      bg: 'danger.default',
      color: 'accent.fg',
      border: 'none',
      cursor: 'pointer',
      _hover: { opacity: '0.9' },
    },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(alertDialogRecipe);

function AlertDialogRootBase(props: ArkDialog.RootProps) {
  return <ArkDialog.Root role="alertdialog" closeOnInteractOutside={false} {...props} />;
}

const Root = withRootProvider(AlertDialogRootBase);
const Trigger = withContext(ArkDialog.Trigger, 'trigger');
const Backdrop = withContext(ArkDialog.Backdrop, 'backdrop');
const Positioner = withContext(ArkDialog.Positioner, 'positioner');
const Content = withContext(ArkDialog.Content, 'content');
const Title = withContext(ArkDialog.Title, 'title');
const Description = withContext(ArkDialog.Description, 'description');
const Footer = withContext('footer', 'footer');
const CancelTrigger = withContext(ArkDialog.CloseTrigger, 'cancelTrigger');
const ActionTrigger = withContext(ArkDialog.CloseTrigger, 'actionTrigger');

export type AlertDialogRootProps = NoInlineStyle<ComponentProps<typeof Root>>;

export const AlertDialog = {
  Root,
  Trigger,
  Backdrop,
  Positioner,
  Content,
  Title,
  Description,
  Footer,
  CancelTrigger,
  ActionTrigger,
};
`})))()}n();export{t as default};