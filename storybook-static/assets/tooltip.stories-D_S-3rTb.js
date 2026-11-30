import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./tooltip-Dt3tkkdT.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/tooltip/tooltip.stories.tsx`,d={title:`DesignSystem/Overlay/Tooltip`,tags:[`autodocs`]},f={render:()=>(0,o.jsxDEV)(a.Root,{openDelay:0,closeDelay:0,children:[(0,o.jsxDEV)(a.Trigger,{children:`Static Extraction`},void 0,!1,{fileName:u,lineNumber:16,columnNumber:7},void 0),(0,o.jsxDEV)(a.Positioner,{children:(0,o.jsxDEV)(a.Content,{children:`Zero runtime style injection via Panda CSS v2`},void 0,!1,{fileName:u,lineNumber:18,columnNumber:9},void 0)},void 0,!1,{fileName:u,lineNumber:17,columnNumber:7},void 0)]},void 0,!0,{fileName:u,lineNumber:15,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`button`,{name:`Static Extraction`});await c.hover(n),await s(await t.findByText(`Zero runtime style injection via Panda CSS v2`)).toBeVisible()}},p=[`HoverToReveal`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Tooltip.Root openDelay={0} closeDelay={0}>
      <Tooltip.Trigger>Static Extraction</Tooltip.Trigger>
      <Tooltip.Positioner>
        <Tooltip.Content>Zero runtime style injection via Panda CSS v2</Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Static Extraction' });
    await userEvent.hover(trigger);
    await expect(
      await canvas.findByText('Zero runtime style injection via Panda CSS v2')
    ).toBeVisible();
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as HoverToReveal,p as __namedExportsOrder,d as default};