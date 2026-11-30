import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./tabs-BFQBliG4.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/tabs/tabs.stories.tsx`,d={title:`DesignSystem/Navigation/Tabs`,tags:[`autodocs`]},f={render:()=>(0,o.jsxDEV)(a.Root,{defaultValue:`recipes`,children:[(0,o.jsxDEV)(a.List,{children:[(0,o.jsxDEV)(a.Trigger,{value:`recipes`,children:`Recipes`},void 0,!1,{fileName:u,lineNumber:17,columnNumber:9},void 0),(0,o.jsxDEV)(a.Trigger,{value:`tokens`,children:`Tokens`},void 0,!1,{fileName:u,lineNumber:18,columnNumber:9},void 0),(0,o.jsxDEV)(a.Trigger,{value:`a11y`,children:`Accessibility`},void 0,!1,{fileName:u,lineNumber:19,columnNumber:9},void 0)]},void 0,!0,{fileName:u,lineNumber:16,columnNumber:7},void 0),(0,o.jsxDEV)(a.Content,{value:`recipes`,children:`Slot recipes extracted via Panda CSS v2.`},void 0,!1,{fileName:u,lineNumber:21,columnNumber:7},void 0),(0,o.jsxDEV)(a.Content,{value:`tokens`,children:`Obsidian & emerald semantic token contract.`},void 0,!1,{fileName:u,lineNumber:22,columnNumber:7},void 0),(0,o.jsxDEV)(a.Content,{value:`a11y`,children:`WAI-ARIA keyboard behavior via Ark UI v5.`},void 0,!1,{fileName:u,lineNumber:23,columnNumber:7},void 0)]},void 0,!0,{fileName:u,lineNumber:15,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=l(e);await s(t.getByText(`Slot recipes extracted via Panda CSS v2.`)).toBeVisible(),await c.click(t.getByRole(`tab`,{name:`Tokens`})),await s(t.getByText(`Obsidian & emerald semantic token contract.`)).toBeVisible()}},p=[`SwitchTabs`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Tabs.Root defaultValue="recipes">
      <Tabs.List>
        <Tabs.Trigger value="recipes">Recipes</Tabs.Trigger>
        <Tabs.Trigger value="tokens">Tokens</Tabs.Trigger>
        <Tabs.Trigger value="a11y">Accessibility</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="recipes">Slot recipes extracted via Panda CSS v2.</Tabs.Content>
      <Tabs.Content value="tokens">Obsidian &amp; emerald semantic token contract.</Tabs.Content>
      <Tabs.Content value="a11y">WAI-ARIA keyboard behavior via Ark UI v5.</Tabs.Content>
    </Tabs.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Slot recipes extracted via Panda CSS v2.')).toBeVisible();
    await userEvent.click(canvas.getByRole('tab', { name: 'Tokens' }));
    await expect(canvas.getByText('Obsidian & emerald semantic token contract.')).toBeVisible();
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as SwitchTabs,p as __namedExportsOrder,d as default};