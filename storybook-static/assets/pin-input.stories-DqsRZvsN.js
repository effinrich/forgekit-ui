import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./pin-input-DjLtLd09.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/pin-input/pin-input.stories.tsx`,d={title:`DesignSystem/Form/PinInput`,tags:[`autodocs`]},f={render:()=>(0,o.jsxDEV)(a.Root,{children:[(0,o.jsxDEV)(a.Label,{children:`Release Verification Code`},void 0,!1,{fileName:u,lineNumber:16,columnNumber:7},void 0),(0,o.jsxDEV)(a.Control,{children:[0,1,2,3].map(e=>(0,o.jsxDEV)(a.Input,{index:e},e,!1,{fileName:u,lineNumber:19,columnNumber:11},void 0))},void 0,!1,{fileName:u,lineNumber:17,columnNumber:7},void 0),(0,o.jsxDEV)(a.HiddenInput,{},void 0,!1,{fileName:u,lineNumber:22,columnNumber:7},void 0)]},void 0,!0,{fileName:u,lineNumber:15,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=l(e).getAllByRole(`textbox`);await s(t).toHaveLength(4),await c.type(t[0],`2026`),await s(t[0]).toHaveValue(`2`),await s(t[3]).toHaveValue(`6`)}},p=[`TypePinCode`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <PinInput.Root>
      <PinInput.Label>Release Verification Code</PinInput.Label>
      <PinInput.Control>
        {[0, 1, 2, 3].map((index) => (
          <PinInput.Input key={index} index={index} />
        ))}
      </PinInput.Control>
      <PinInput.HiddenInput />
    </PinInput.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const inputs = canvas.getAllByRole('textbox');
    await expect(inputs).toHaveLength(4);
    await userEvent.type(inputs[0], '2026');
    await expect(inputs[0]).toHaveValue('2');
    await expect(inputs[3]).toHaveValue('6');
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as TypePinCode,p as __namedExportsOrder,d as default};