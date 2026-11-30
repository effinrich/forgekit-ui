import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./x-BzYe6FKF.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./button-DQjEcMW5.js";import{n as u,t as d}from"./drawer-C8PQr9dn.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),r(),o(),c(),u(),f=s(),t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`/app/applet/src/shared/ui/drawer/drawer.stories.tsx`,v={title:`DesignSystem/Overlay/Drawer`,tags:[`autodocs`]},y={render:()=>(0,f.jsxDEV)(d.Root,{placement:`right`,size:`md`,children:[(0,f.jsxDEV)(d.Trigger,{children:`Open Animated Drawer`},void 0,!1,{fileName:_,lineNumber:19,columnNumber:7},void 0),(0,f.jsxDEV)(d.Backdrop,{},void 0,!1,{fileName:_,lineNumber:20,columnNumber:7},void 0),(0,f.jsxDEV)(d.Positioner,{children:(0,f.jsxDEV)(d.Content,{children:[(0,f.jsxDEV)(d.Header,{children:[(0,f.jsxDEV)(d.Title,{children:`Animated Slide-Over`},void 0,!1,{fileName:_,lineNumber:24,columnNumber:13},void 0),(0,f.jsxDEV)(d.Description,{children:`Slides smoothly via GPU-composited transform keyframes.`},void 0,!1,{fileName:_,lineNumber:25,columnNumber:13},void 0)]},void 0,!0,{fileName:_,lineNumber:23,columnNumber:11},void 0),(0,f.jsxDEV)(d.Body,{children:`Supports right, left, top, and bottom placements plus sm, md, and lg sizes.`},void 0,!1,{fileName:_,lineNumber:29,columnNumber:11},void 0),(0,f.jsxDEV)(d.Footer,{children:[(0,f.jsxDEV)(d.CloseTrigger,{"aria-label":`Close drawer`,children:(0,f.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:34,columnNumber:15},void 0)},void 0,!1,{fileName:_,lineNumber:33,columnNumber:13},void 0),(0,f.jsxDEV)(l,{variant:`solid`,size:`sm`,children:`Apply`},void 0,!1,{fileName:_,lineNumber:36,columnNumber:13},void 0)]},void 0,!0,{fileName:_,lineNumber:32,columnNumber:11},void 0)]},void 0,!0,{fileName:_,lineNumber:22,columnNumber:9},void 0)},void 0,!1,{fileName:_,lineNumber:21,columnNumber:7},void 0)]},void 0,!0,{fileName:_,lineNumber:18,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=g(e);await m.click(t.getByRole(`button`,{name:`Open Animated Drawer`}));let n=await t.findByRole(`dialog`);await p(n).toBeVisible(),await p(getComputedStyle(n).animationName).toBe(`drawerSlideInRight`),await m.click(t.getByRole(`button`,{name:`Close drawer`})),await h(()=>{p(n).not.toBeVisible()})}},b=[`AnimatedRightDrawer`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Drawer.Root placement="right" size="md">
      <Drawer.Trigger>Open Animated Drawer</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Animated Slide-Over</Drawer.Title>
            <Drawer.Description>
              Slides smoothly via GPU-composited transform keyframes.
            </Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>
            Supports right, left, top, and bottom placements plus sm, md, and lg sizes.
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.CloseTrigger aria-label="Close drawer">
              <X className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </Drawer.CloseTrigger>
            <Button variant="solid" size="sm">
              Apply
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open Animated Drawer' }));
    const dialog = await canvas.findByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(getComputedStyle(dialog).animationName).toBe('drawerSlideInRight');
    await userEvent.click(canvas.getByRole('button', { name: 'Close drawer' }));
    await waitFor(() => {
      expect(dialog).not.toBeVisible();
    });
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as AnimatedRightDrawer,b as __namedExportsOrder,v as default};