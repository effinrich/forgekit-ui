import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{a as r,i,n as a,o,r as s,t as c}from"./text-align-start-CAQryeyD.js";import{c as l,l as u,t as d}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as f,t as p}from"./toggle-group-CC_htWYM.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),o(),a(),i(),u(),f(),m=d(),t(),{expect:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y=`/app/applet/src/shared/ui/toggle-group/toggle-group.stories.tsx`,b={title:`DesignSystem/Form/ToggleGroup`,tags:[`autodocs`]},x={render:()=>(0,m.jsxDEV)(p.Root,{defaultValue:[`left`],children:[(0,m.jsxDEV)(p.Item,{value:`left`,"aria-label":`Align left`,children:(0,m.jsxDEV)(c,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:19,columnNumber:9},void 0)},void 0,!1,{fileName:y,lineNumber:18,columnNumber:7},void 0),(0,m.jsxDEV)(p.Item,{value:`center`,"aria-label":`Align center`,children:(0,m.jsxDEV)(r,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:22,columnNumber:9},void 0)},void 0,!1,{fileName:y,lineNumber:21,columnNumber:7},void 0),(0,m.jsxDEV)(p.Item,{value:`right`,"aria-label":`Align right`,children:(0,m.jsxDEV)(s,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:25,columnNumber:9},void 0)},void 0,!1,{fileName:y,lineNumber:24,columnNumber:7},void 0)]},void 0,!0,{fileName:y,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=v(e).getByRole(`radio`,{name:`Align center`});await g.click(t),await _(()=>{h(t).toHaveAttribute(`aria-checked`,`true`)})}},S=[`ToggleAlignmentOptions`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ToggleGroup.Root defaultValue={['left']}>
      <ToggleGroup.Item value="left" aria-label="Align left">
        <AlignLeft className={css({ h: '4', w: '4' })} aria-hidden="true" />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="center" aria-label="Align center">
        <AlignCenter className={css({ h: '4', w: '4' })} aria-hidden="true" />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="right" aria-label="Align right">
        <AlignRight className={css({ h: '4', w: '4' })} aria-hidden="true" />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const centerBtn = canvas.getByRole('radio', { name: 'Align center' });
    await userEvent.click(centerBtn);
    await waitFor(() => {
      expect(centerBtn).toHaveAttribute('aria-checked', 'true');
    });
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as ToggleAlignmentOptions,S as __namedExportsOrder,b as default};