import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./field-ZLQbqYwx.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f=`/app/applet/src/shared/ui/field/field.stories.tsx`,p={title:`DesignSystem/Form/Field`,tags:[`autodocs`]},m={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`sm`}),children:(0,c.jsxDEV)(s.Root,{invalid:!0,children:[(0,c.jsxDEV)(s.Label,{children:`Package Scope`},void 0,!1,{fileName:f,lineNumber:18,columnNumber:9},void 0),(0,c.jsxDEV)(s.Input,{placeholder:`@acme/ui`},void 0,!1,{fileName:f,lineNumber:19,columnNumber:9},void 0),(0,c.jsxDEV)(s.HelperText,{children:`Must be valid ESM package scope.`},void 0,!1,{fileName:f,lineNumber:20,columnNumber:9},void 0),(0,c.jsxDEV)(s.ErrorText,{children:`Inline style attributes are forbidden.`},void 0,!1,{fileName:f,lineNumber:21,columnNumber:9},void 0)]},void 0,!0,{fileName:f,lineNumber:17,columnNumber:7},void 0)},void 0,!1,{fileName:f,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=d(e),n=t.getByLabelText(`Package Scope`);await l(n).toHaveAttribute(`aria-invalid`,`true`),await u.type(n,`@obsidian/ui`),await l(n).toHaveValue(`@obsidian/ui`),await l(t.getByText(`Inline style attributes are forbidden.`)).toBeInTheDocument()}},h=[`InvalidFieldValidation`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <Field.Root invalid>
        <Field.Label>Package Scope</Field.Label>
        <Field.Input placeholder="@acme/ui" />
        <Field.HelperText>Must be valid ESM package scope.</Field.HelperText>
        <Field.ErrorText>Inline style attributes are forbidden.</Field.ErrorText>
      </Field.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Package Scope');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await userEvent.type(input, '@obsidian/ui');
    await expect(input).toHaveValue('@obsidian/ui');
    await expect(canvas.getByText('Inline style attributes are forbidden.')).toBeInTheDocument();
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as InvalidFieldValidation,h as __namedExportsOrder,p as default};