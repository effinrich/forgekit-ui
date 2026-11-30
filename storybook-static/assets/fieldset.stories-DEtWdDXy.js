import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./field-ZLQbqYwx.js";import{n as c,t as l}from"./fieldset-B9M9g_pa.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o(),c(),u=a(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/fieldset/fieldset.stories.tsx`,m={title:`DesignSystem/Form/Fieldset`,tags:[`autodocs`]},h={render:()=>(0,u.jsxDEV)(`div`,{className:r({maxW:`sm`}),children:(0,u.jsxDEV)(l.Root,{children:[(0,u.jsxDEV)(l.Legend,{children:`Preset Metadata`},void 0,!1,{fileName:p,lineNumber:19,columnNumber:9},void 0),(0,u.jsxDEV)(l.HelperText,{children:`Defines exported package name and semantic token prefix.`},void 0,!1,{fileName:p,lineNumber:20,columnNumber:9},void 0),(0,u.jsxDEV)(s.Root,{children:[(0,u.jsxDEV)(s.Label,{children:`Preset Name`},void 0,!1,{fileName:p,lineNumber:24,columnNumber:11},void 0),(0,u.jsxDEV)(s.Input,{defaultValue:`obsidian-ark-panda-v2`},void 0,!1,{fileName:p,lineNumber:25,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:23,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:p,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await d(t.getByText(`Preset Metadata`)).toBeInTheDocument(),await d(t.getByLabelText(`Preset Name`)).toHaveValue(`obsidian-ark-panda-v2`)}},g=[`GroupedFormFields`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <Fieldset.Root>
        <Fieldset.Legend>Preset Metadata</Fieldset.Legend>
        <Fieldset.HelperText>
          Defines exported package name and semantic token prefix.
        </Fieldset.HelperText>
        <Field.Root>
          <Field.Label>Preset Name</Field.Label>
          <Field.Input defaultValue="obsidian-ark-panda-v2" />
        </Field.Root>
      </Fieldset.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Preset Metadata')).toBeInTheDocument();
    await expect(canvas.getByLabelText('Preset Name')).toHaveValue('obsidian-ark-panda-v2');
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as GroupedFormFields,g as __namedExportsOrder,m as default};