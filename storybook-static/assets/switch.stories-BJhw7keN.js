import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./switch-IL8OhTr_.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/switch/switch.stories.tsx`,d={title:`DesignSystem/Form/Switch`,tags:[`autodocs`]},f={render:()=>(0,o.jsxDEV)(a.Root,{children:[(0,o.jsxDEV)(a.Control,{children:(0,o.jsxDEV)(a.Thumb,{},void 0,!1,{fileName:u,lineNumber:17,columnNumber:9},void 0)},void 0,!1,{fileName:u,lineNumber:16,columnNumber:7},void 0),(0,o.jsxDEV)(a.Label,{children:`Use Rust/Oxc compiler`},void 0,!1,{fileName:u,lineNumber:19,columnNumber:7},void 0),(0,o.jsxDEV)(a.HiddenInput,{},void 0,!1,{fileName:u,lineNumber:20,columnNumber:7},void 0)]},void 0,!0,{fileName:u,lineNumber:15,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`checkbox`);await s(n).not.toBeChecked(),await c.click(t.getByText(`Use Rust/Oxc compiler`)),await s(n).toBeChecked()}},p=[`ToggleSwitch`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Switch.Root>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>Use Rust/Oxc compiler</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('checkbox');
    await expect(control).not.toBeChecked();
    await userEvent.click(canvas.getByText('Use Rust/Oxc compiler'));
    await expect(control).toBeChecked();
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as ToggleSwitch,p as __namedExportsOrder,d as default};