import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./angle-slider-CGfKVIXZ.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/angle-slider/angle-slider.stories.tsx`,f={title:`DesignSystem/Form/AngleSlider`,tags:[`autodocs`]},p=[0,45,90,135,180,225,270,315],m={render:()=>(0,o.jsxDEV)(a.Root,{defaultValue:45,step:15,children:[(0,o.jsxDEV)(a.Label,{children:`Gradient Angle`},void 0,!1,{fileName:d,lineNumber:18,columnNumber:7},void 0),(0,o.jsxDEV)(a.Control,{children:[(0,o.jsxDEV)(a.Thumb,{},void 0,!1,{fileName:d,lineNumber:20,columnNumber:9},void 0),(0,o.jsxDEV)(a.MarkerGroup,{children:p.map(e=>(0,o.jsxDEV)(a.Marker,{value:e},e,!1,{fileName:d,lineNumber:23,columnNumber:13},void 0))},void 0,!1,{fileName:d,lineNumber:21,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:19,columnNumber:7},void 0),(0,o.jsxDEV)(a.ValueText,{},void 0,!1,{fileName:d,lineNumber:27,columnNumber:7},void 0),(0,o.jsxDEV)(a.HiddenInput,{},void 0,!1,{fileName:d,lineNumber:28,columnNumber:7},void 0)]},void 0,!0,{fileName:d,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e).getByRole(`slider`,{name:`Gradient Angle`});await s(t).toHaveAttribute(`aria-valuenow`,`45`),t.focus(),await c.keyboard(`{ArrowRight}`),await l(()=>{s(t).toHaveAttribute(`aria-valuenow`,`60`)})}},h=[`GradientAngleDial`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <AngleSlider.Root defaultValue={45} step={15}>
      <AngleSlider.Label>Gradient Angle</AngleSlider.Label>
      <AngleSlider.Control>
        <AngleSlider.Thumb />
        <AngleSlider.MarkerGroup>
          {MARKERS.map((deg) => (
            <AngleSlider.Marker key={deg} value={deg} />
          ))}
        </AngleSlider.MarkerGroup>
      </AngleSlider.Control>
      <AngleSlider.ValueText />
      <AngleSlider.HiddenInput />
    </AngleSlider.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: 'Gradient Angle' });
    await expect(slider).toHaveAttribute('aria-valuenow', '45');
    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => {
      expect(slider).toHaveAttribute('aria-valuenow', '60');
    });
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as GradientAngleDial,h as __namedExportsOrder,f as default};