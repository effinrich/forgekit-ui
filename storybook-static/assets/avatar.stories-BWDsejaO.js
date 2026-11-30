import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./avatar-BwX2-1-e.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/avatar/avatar.stories.tsx`,f={title:`DesignSystem/DataDisplay/Avatar`,tags:[`autodocs`]},p={render:()=>(0,c.jsxDEV)(`div`,{className:r({display:`flex`,alignItems:`center`,gap:`3`}),children:[(0,c.jsxDEV)(s.Root,{size:`sm`,children:(0,c.jsxDEV)(s.Fallback,{children:`RT`},void 0,!1,{fileName:d,lineNumber:18,columnNumber:9},void 0)},void 0,!1,{fileName:d,lineNumber:17,columnNumber:7},void 0),(0,c.jsxDEV)(s.Root,{size:`md`,children:(0,c.jsxDEV)(s.Fallback,{children:`DS`},void 0,!1,{fileName:d,lineNumber:21,columnNumber:9},void 0)},void 0,!1,{fileName:d,lineNumber:20,columnNumber:7},void 0),(0,c.jsxDEV)(s.Root,{size:`lg`,children:(0,c.jsxDEV)(s.Fallback,{children:`PV`},void 0,!1,{fileName:d,lineNumber:24,columnNumber:9},void 0)},void 0,!1,{fileName:d,lineNumber:23,columnNumber:7},void 0)]},void 0,!0,{fileName:d,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByText(`RT`)).toBeVisible(),await l(t.getByText(`PV`)).toBeVisible()}},m=[`FallbackInitials`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', alignItems: 'center', gap: '3' })}>
      <Avatar.Root size="sm">
        <Avatar.Fallback>RT</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="md">
        <Avatar.Fallback>DS</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="lg">
        <Avatar.Fallback>PV</Avatar.Fallback>
      </Avatar.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('RT')).toBeVisible();
    await expect(canvas.getByText('PV')).toBeVisible();
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as FallbackInitials,m as __namedExportsOrder,f as default};