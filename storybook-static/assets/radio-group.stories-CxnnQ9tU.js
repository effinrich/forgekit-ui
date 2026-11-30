import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./radio-group-BytQSrPu.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/radio-group/radio-group.stories.tsx`,d={title:`DesignSystem/Form/RadioGroup`,tags:[`autodocs`]},f=[{value:`park-fork`,label:`Fork Open-Code Park UI`},{value:`ark-greenfield`,label:`Greenfield Ark UI + Panda v2`}],p={render:()=>(0,o.jsxDEV)(a.Root,{defaultValue:`park-fork`,children:[(0,o.jsxDEV)(a.Label,{children:`Architecture Path`},void 0,!1,{fileName:u,lineNumber:21,columnNumber:7},void 0),f.map(e=>(0,o.jsxDEV)(a.Item,{value:e.value,children:[(0,o.jsxDEV)(a.ItemControl,{},void 0,!1,{fileName:u,lineNumber:24,columnNumber:11},void 0),(0,o.jsxDEV)(a.ItemText,{children:e.label},void 0,!1,{fileName:u,lineNumber:25,columnNumber:11},void 0),(0,o.jsxDEV)(a.ItemHiddenInput,{},void 0,!1,{fileName:u,lineNumber:26,columnNumber:11},void 0)]},e.value,!0,{fileName:u,lineNumber:23,columnNumber:9},void 0))]},void 0,!0,{fileName:u,lineNumber:20,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`radio`,{name:`Greenfield Ark UI + Panda v2`});await s(n).not.toBeChecked(),await c.click(t.getByText(`Greenfield Ark UI + Panda v2`)),await s(n).toBeChecked()}},m=[`SelectArchitectureOption`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadioGroup.Root defaultValue="park-fork">
      <RadioGroup.Label>Architecture Path</RadioGroup.Label>
      {OPTIONS.map((opt) => (
        <RadioGroup.Item key={opt.value} value={opt.value}>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{opt.label}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const greenfield = canvas.getByRole('radio', { name: 'Greenfield Ark UI + Panda v2' });
    await expect(greenfield).not.toBeChecked();
    await userEvent.click(canvas.getByText('Greenfield Ark UI + Panda v2'));
    await expect(greenfield).toBeChecked();
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as SelectArchitectureOption,m as __namedExportsOrder,d as default};