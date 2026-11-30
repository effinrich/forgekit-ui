import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{i as o,n as s,t as c}from"./color-picker-VNAF-djl.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),s(),l=a(),t(),{expect:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m=`/app/applet/src/shared/ui/color-picker/color-picker.stories.tsx`,h={title:`DesignSystem/Form/ColorPicker`,tags:[`autodocs`]},g=[`#10B981`,`#047857`,`#F59E0B`,`#EF4444`,`#38BDF8`],_={render:()=>(0,l.jsxDEV)(`div`,{className:r({maxW:`xs`}),children:(0,l.jsxDEV)(c.Root,{defaultValue:o(`#10B981`),children:[(0,l.jsxDEV)(c.Label,{children:`Accent Semantic Token`},void 0,!1,{fileName:m,lineNumber:20,columnNumber:9},void 0),(0,l.jsxDEV)(c.Control,{children:[(0,l.jsxDEV)(c.Trigger,{"aria-label":`Pick accent color`,children:[(0,l.jsxDEV)(c.ValueSwatch,{},void 0,!1,{fileName:m,lineNumber:23,columnNumber:13},void 0),(0,l.jsxDEV)(c.ValueText,{},void 0,!1,{fileName:m,lineNumber:24,columnNumber:13},void 0)]},void 0,!0,{fileName:m,lineNumber:22,columnNumber:11},void 0),(0,l.jsxDEV)(c.ChannelInput,{channel:`hex`,"aria-label":`Hex color value`},void 0,!1,{fileName:m,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:m,lineNumber:21,columnNumber:9},void 0),(0,l.jsxDEV)(c.Positioner,{children:(0,l.jsxDEV)(c.Content,{children:[(0,l.jsxDEV)(c.Area,{children:[(0,l.jsxDEV)(c.AreaBackground,{},void 0,!1,{fileName:m,lineNumber:31,columnNumber:15},void 0),(0,l.jsxDEV)(c.AreaThumb,{},void 0,!1,{fileName:m,lineNumber:32,columnNumber:15},void 0)]},void 0,!0,{fileName:m,lineNumber:30,columnNumber:13},void 0),(0,l.jsxDEV)(c.ChannelSlider,{channel:`hue`,children:[(0,l.jsxDEV)(c.ChannelSliderTrack,{},void 0,!1,{fileName:m,lineNumber:35,columnNumber:15},void 0),(0,l.jsxDEV)(c.ChannelSliderThumb,{},void 0,!1,{fileName:m,lineNumber:36,columnNumber:15},void 0)]},void 0,!0,{fileName:m,lineNumber:34,columnNumber:13},void 0),(0,l.jsxDEV)(c.SwatchGroup,{children:g.map(e=>(0,l.jsxDEV)(c.SwatchTrigger,{value:e,"aria-label":`Select ${e}`,children:(0,l.jsxDEV)(c.Swatch,{value:e},void 0,!1,{fileName:m,lineNumber:41,columnNumber:19},void 0)},e,!1,{fileName:m,lineNumber:40,columnNumber:17},void 0))},void 0,!1,{fileName:m,lineNumber:38,columnNumber:13},void 0)]},void 0,!0,{fileName:m,lineNumber:29,columnNumber:11},void 0)},void 0,!1,{fileName:m,lineNumber:28,columnNumber:9},void 0),(0,l.jsxDEV)(c.HiddenInput,{},void 0,!1,{fileName:m,lineNumber:47,columnNumber:9},void 0)]},void 0,!0,{fileName:m,lineNumber:19,columnNumber:7},void 0)},void 0,!1,{fileName:m,lineNumber:18,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=p(e),n=t.getByRole(`button`,{name:`Accent Semantic Token`});await d.click(n);let r=await t.findByRole(`button`,{name:`Select #F59E0B`});await d.click(r),await f(()=>{u(t.getByRole(`textbox`,{name:`Hex color value`})).toHaveValue(`#F59E0B`)})}},v=[`AccentTokenColorPicker`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <ColorPicker.Root defaultValue={parseColor('#10B981')}>
        <ColorPicker.Label>Accent Semantic Token</ColorPicker.Label>
        <ColorPicker.Control>
          <ColorPicker.Trigger aria-label="Pick accent color">
            <ColorPicker.ValueSwatch />
            <ColorPicker.ValueText />
          </ColorPicker.Trigger>
          <ColorPicker.ChannelInput channel="hex" aria-label="Hex color value" />
        </ColorPicker.Control>
        <ColorPicker.Positioner>
          <ColorPicker.Content>
            <ColorPicker.Area>
              <ColorPicker.AreaBackground />
              <ColorPicker.AreaThumb />
            </ColorPicker.Area>
            <ColorPicker.ChannelSlider channel="hue">
              <ColorPicker.ChannelSliderTrack />
              <ColorPicker.ChannelSliderThumb />
            </ColorPicker.ChannelSlider>
            <ColorPicker.SwatchGroup>
              {PRESET_SWATCHES.map((hex) => (
                <ColorPicker.SwatchTrigger key={hex} value={hex} aria-label={\`Select \${hex}\`}>
                  <ColorPicker.Swatch value={hex} />
                </ColorPicker.SwatchTrigger>
              ))}
            </ColorPicker.SwatchGroup>
          </ColorPicker.Content>
        </ColorPicker.Positioner>
        <ColorPicker.HiddenInput />
      </ColorPicker.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Accent Semantic Token' });
    await userEvent.click(trigger);
    const amberSwatch = await canvas.findByRole('button', { name: 'Select #F59E0B' });
    await userEvent.click(amberSwatch);
    await waitFor(() => {
      expect(canvas.getByRole('textbox', { name: 'Hex color value' })).toHaveValue('#F59E0B');
    });
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as AccentTokenColorPicker,v as __namedExportsOrder,h as default};