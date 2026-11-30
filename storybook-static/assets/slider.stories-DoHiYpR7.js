import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./slider-BA5fOglW.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f=`/app/applet/src/shared/ui/slider/slider.stories.tsx`,p={title:`DesignSystem/Form/Slider`,tags:[`autodocs`]},m={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`xs`}),children:(0,c.jsxDEV)(s.Root,{defaultValue:[40],min:0,max:100,step:10,children:[(0,c.jsxDEV)(`div`,{className:r({display:`flex`,alignItems:`center`,justifyContent:`space-between`}),children:[(0,c.jsxDEV)(s.Label,{children:`Component Count`},void 0,!1,{fileName:f,lineNumber:25,columnNumber:11},void 0),(0,c.jsxDEV)(s.ValueText,{},void 0,!1,{fileName:f,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:f,lineNumber:18,columnNumber:9},void 0),(0,c.jsxDEV)(s.Control,{children:[(0,c.jsxDEV)(s.Track,{children:(0,c.jsxDEV)(s.Range,{},void 0,!1,{fileName:f,lineNumber:30,columnNumber:13},void 0)},void 0,!1,{fileName:f,lineNumber:29,columnNumber:11},void 0),(0,c.jsxDEV)(s.Thumb,{index:0,children:(0,c.jsxDEV)(s.HiddenInput,{},void 0,!1,{fileName:f,lineNumber:33,columnNumber:13},void 0)},void 0,!1,{fileName:f,lineNumber:32,columnNumber:11},void 0)]},void 0,!0,{fileName:f,lineNumber:28,columnNumber:9},void 0)]},void 0,!0,{fileName:f,lineNumber:17,columnNumber:7},void 0)},void 0,!1,{fileName:f,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=d(e).getByRole(`slider`);await l(t).toHaveAttribute(`aria-valuenow`,`40`),t.focus(),await u.keyboard(`{ArrowRight}`),await l(t).toHaveAttribute(`aria-valuenow`,`50`)}},h=[`KeyboardAdjust`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <Slider.Root defaultValue={[40]} min={0} max={100} step={10}>
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          })}
        >
          <Slider.Label>Component Count</Slider.Label>
          <Slider.ValueText />
        </div>
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
          </Slider.Track>
          <Slider.Thumb index={0}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        </Slider.Control>
      </Slider.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const thumb = canvas.getByRole('slider');
    await expect(thumb).toHaveAttribute('aria-valuenow', '40');
    thumb.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(thumb).toHaveAttribute('aria-valuenow', '50');
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as KeyboardAdjust,h as __namedExportsOrder,p as default};