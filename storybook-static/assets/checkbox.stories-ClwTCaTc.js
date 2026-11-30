import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./check-XB4egX63.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./checkbox-lbzNRRLq.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o(),r(),c(),u=s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m=`/app/applet/src/shared/ui/checkbox/checkbox.stories.tsx`,h={title:`DesignSystem/Form/Checkbox`,tags:[`autodocs`]},g={render:()=>(0,u.jsxDEV)(l.Root,{children:[(0,u.jsxDEV)(l.Control,{children:(0,u.jsxDEV)(l.Indicator,{children:(0,u.jsxDEV)(i,{className:a({h:`3`,w:`3`}),"aria-hidden":`true`},void 0,!1,{fileName:m,lineNumber:20,columnNumber:11},void 0)},void 0,!1,{fileName:m,lineNumber:19,columnNumber:9},void 0)},void 0,!1,{fileName:m,lineNumber:18,columnNumber:7},void 0),(0,u.jsxDEV)(l.Label,{children:`Enforce Omit<..., 'style'>`},void 0,!1,{fileName:m,lineNumber:23,columnNumber:7},void 0),(0,u.jsxDEV)(l.HiddenInput,{},void 0,!1,{fileName:m,lineNumber:24,columnNumber:7},void 0)]},void 0,!0,{fileName:m,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=p(e),n=t.getByRole(`checkbox`);await d(n).not.toBeChecked(),await f.click(t.getByText(/Enforce Omit/i)),await d(n).toBeChecked()}},_=[`ToggleCheckbox`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Checkbox.Root>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Check className={css({ h: '3', w: '3' })} aria-hidden="true" />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Enforce Omit&lt;..., &apos;style&apos;&gt;</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(canvas.getByText(/Enforce Omit/i));
    await expect(checkbox).toBeChecked();
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ToggleCheckbox,_ as __namedExportsOrder,h as default};