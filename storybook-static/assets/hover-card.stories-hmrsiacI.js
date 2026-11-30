import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./hover-card-D2VOIaau.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f=`/app/applet/src/shared/ui/hover-card/hover-card.stories.tsx`,p={title:`DesignSystem/Overlay/HoverCard`,tags:[`autodocs`]},m={render:()=>(0,c.jsxDEV)(s.Root,{openDelay:0,closeDelay:0,children:[(0,c.jsxDEV)(s.Trigger,{asChild:!0,children:(0,c.jsxDEV)(`a`,{href:`#ark-ui`,children:`@ark-ui/react`},void 0,!1,{fileName:f,lineNumber:18,columnNumber:9},void 0)},void 0,!1,{fileName:f,lineNumber:17,columnNumber:7},void 0),(0,c.jsxDEV)(s.Positioner,{children:(0,c.jsxDEV)(s.Content,{children:[(0,c.jsxDEV)(`p`,{className:r({fontSize:`xs`,fontWeight:`600`,color:`fg.strong`}),children:`Ark UI v5`},void 0,!1,{fileName:f,lineNumber:22,columnNumber:11},void 0),(0,c.jsxDEV)(`p`,{className:r({mt:`1`,fontSize:`xs`,color:`fg.muted`}),children:`Headless state-machine primitives backed by Zag.js.`},void 0,!1,{fileName:f,lineNumber:25,columnNumber:11},void 0)]},void 0,!0,{fileName:f,lineNumber:21,columnNumber:9},void 0)},void 0,!1,{fileName:f,lineNumber:20,columnNumber:7},void 0)]},void 0,!0,{fileName:f,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=d(e);await u.hover(t.getByRole(`link`,{name:`@ark-ui/react`})),await l(await t.findByText(`Ark UI v5`)).toBeVisible()}},h=[`PreviewOnHover`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <HoverCard.Root openDelay={0} closeDelay={0}>
      <HoverCard.Trigger asChild>
        <a href="#ark-ui">@ark-ui/react</a>
      </HoverCard.Trigger>
      <HoverCard.Positioner>
        <HoverCard.Content>
          <p className={css({ fontSize: 'xs', fontWeight: '600', color: 'fg.strong' })}>
            Ark UI v5
          </p>
          <p className={css({ mt: '1', fontSize: 'xs', color: 'fg.muted' })}>
            Headless state-machine primitives backed by Zag.js.
          </p>
        </HoverCard.Content>
      </HoverCard.Positioner>
    </HoverCard.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByRole('link', { name: '@ark-ui/react' }));
    await expect(await canvas.findByText('Ark UI v5')).toBeVisible();
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as PreviewOnHover,h as __namedExportsOrder,p as default};