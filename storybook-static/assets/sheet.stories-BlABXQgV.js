import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./x-BzYe6FKF.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./button-DQjEcMW5.js";import{n as u,t as d}from"./sheet-DMYDtso2.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),r(),o(),c(),u(),f=s(),t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`/app/applet/src/shared/ui/sheet/sheet.stories.tsx`,v={title:`DesignSystem/Overlay/Sheet`,tags:[`autodocs`]},y={render:()=>(0,f.jsxDEV)(d.Root,{children:[(0,f.jsxDEV)(d.Trigger,{children:`Open Action Sheet`},void 0,!1,{fileName:_,lineNumber:19,columnNumber:7},void 0),(0,f.jsxDEV)(d.Backdrop,{},void 0,!1,{fileName:_,lineNumber:20,columnNumber:7},void 0),(0,f.jsxDEV)(d.Positioner,{children:(0,f.jsxDEV)(d.Content,{children:[(0,f.jsxDEV)(d.Handle,{"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:23,columnNumber:11},void 0),(0,f.jsxDEV)(d.Header,{children:[(0,f.jsxDEV)(d.Title,{children:`Export Theme Bundle`},void 0,!1,{fileName:_,lineNumber:25,columnNumber:13},void 0),(0,f.jsxDEV)(d.Description,{children:`Select formats to include in your preset release.`},void 0,!1,{fileName:_,lineNumber:26,columnNumber:13},void 0)]},void 0,!0,{fileName:_,lineNumber:24,columnNumber:11},void 0),(0,f.jsxDEV)(d.Body,{children:`Includes static CSS layers, TypeScript semantic token declarations, and Storybook docs.`},void 0,!1,{fileName:_,lineNumber:28,columnNumber:11},void 0),(0,f.jsxDEV)(d.Footer,{children:[(0,f.jsxDEV)(d.CloseTrigger,{asChild:!0,children:(0,f.jsxDEV)(l,{variant:`outline`,size:`sm`,children:`Cancel`},void 0,!1,{fileName:_,lineNumber:33,columnNumber:15},void 0)},void 0,!1,{fileName:_,lineNumber:32,columnNumber:13},void 0),(0,f.jsxDEV)(l,{variant:`solid`,size:`sm`,children:`Download Bundle`},void 0,!1,{fileName:_,lineNumber:37,columnNumber:13},void 0)]},void 0,!0,{fileName:_,lineNumber:31,columnNumber:11},void 0),(0,f.jsxDEV)(d.CloseTrigger,{"aria-label":`Close sheet`,children:(0,f.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:42,columnNumber:13},void 0)},void 0,!1,{fileName:_,lineNumber:41,columnNumber:11},void 0)]},void 0,!0,{fileName:_,lineNumber:22,columnNumber:9},void 0)},void 0,!1,{fileName:_,lineNumber:21,columnNumber:7},void 0)]},void 0,!0,{fileName:_,lineNumber:18,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=g(e);await m.click(t.getByRole(`button`,{name:`Open Action Sheet`}));let n=await t.findByRole(`dialog`);await h(()=>{p(n).toBeVisible(),p(getComputedStyle(n).animationName).toBe(`drawerSlideInBottom`)}),await m.click(t.getByRole(`button`,{name:`Close sheet`}))}},b=[`BottomActionSheet`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Sheet.Root>
      <Sheet.Trigger>Open Action Sheet</Sheet.Trigger>
      <Sheet.Backdrop />
      <Sheet.Positioner>
        <Sheet.Content>
          <Sheet.Handle aria-hidden="true" />
          <Sheet.Header>
            <Sheet.Title>Export Theme Bundle</Sheet.Title>
            <Sheet.Description>Select formats to include in your preset release.</Sheet.Description>
          </Sheet.Header>
          <Sheet.Body>
            Includes static CSS layers, TypeScript semantic token declarations, and Storybook docs.
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.CloseTrigger asChild>
              <Button variant="outline" size="sm">
                Cancel
              </Button>
            </Sheet.CloseTrigger>
            <Button variant="solid" size="sm">
              Download Bundle
            </Button>
          </Sheet.Footer>
          <Sheet.CloseTrigger aria-label="Close sheet">
            <X className={css({ h: '4', w: '4' })} aria-hidden="true" />
          </Sheet.CloseTrigger>
        </Sheet.Content>
      </Sheet.Positioner>
    </Sheet.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open Action Sheet' }));
    const dialog = await canvas.findByRole('dialog');
    await waitFor(() => {
      expect(dialog).toBeVisible();
      expect(getComputedStyle(dialog).animationName).toBe('drawerSlideInBottom');
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Close sheet' }));
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as BottomActionSheet,b as __namedExportsOrder,v as default};