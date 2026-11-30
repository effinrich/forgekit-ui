import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./x-BzYe6FKF.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./dialog-C_Kz3y2r.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o(),r(),c(),u=s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m=`/app/applet/src/shared/ui/dialog/dialog.stories.tsx`,h={title:`DesignSystem/Overlay/Dialog`,tags:[`autodocs`]},g={render:()=>(0,u.jsxDEV)(l.Root,{children:[(0,u.jsxDEV)(l.Trigger,{children:`Inspect Cutover Gate`},void 0,!1,{fileName:m,lineNumber:18,columnNumber:7},void 0),(0,u.jsxDEV)(l.Backdrop,{},void 0,!1,{fileName:m,lineNumber:19,columnNumber:7},void 0),(0,u.jsxDEV)(l.Positioner,{children:(0,u.jsxDEV)(l.Content,{children:[(0,u.jsxDEV)(l.Title,{children:`Panda CSS v2 Cutover Gate`},void 0,!1,{fileName:m,lineNumber:22,columnNumber:11},void 0),(0,u.jsxDEV)(l.Description,{children:`Confirm zero inline styles and passing Storybook interaction suites before publishing.`},void 0,!1,{fileName:m,lineNumber:23,columnNumber:11},void 0),(0,u.jsxDEV)(l.CloseTrigger,{"aria-label":`Close dialog`,children:(0,u.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:m,lineNumber:27,columnNumber:13},void 0)},void 0,!1,{fileName:m,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:m,lineNumber:21,columnNumber:9},void 0)},void 0,!1,{fileName:m,lineNumber:20,columnNumber:7},void 0)]},void 0,!0,{fileName:m,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Inspect Cutover Gate`}));let n=await t.findByRole(`dialog`);await d(n).toBeVisible(),await f.click(t.getByRole(`button`,{name:`Close dialog`})),await d(n).not.toBeVisible()}},_=[`OpenAndCloseDialog`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger>Inspect Cutover Gate</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>Panda CSS v2 Cutover Gate</Dialog.Title>
          <Dialog.Description>
            Confirm zero inline styles and passing Storybook interaction suites before publishing.
          </Dialog.Description>
          <Dialog.CloseTrigger aria-label="Close dialog">
            <X className={css({ h: '4', w: '4' })} aria-hidden="true" />
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Inspect Cutover Gate' }));
    const dialog = await canvas.findByRole('dialog');
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Close dialog' }));
    await expect(dialog).not.toBeVisible();
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as OpenAndCloseDialog,_ as __namedExportsOrder,h as default};