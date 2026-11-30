import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./code-CxEgPTVw.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`DesignSystem/Primitives/Code`,component:i,tags:[`autodocs`],args:{children:`panda codegen --clean`,variant:`outline`}},c={play:async({canvasElement:e})=>{let t=o(e).getByText(`panda codegen --clean`);await a(t).toBeInTheDocument(),await a(t.getAttribute(`style`)).toBeNull()}},l=[`InlineCommand`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText('panda codegen --clean');
    await expect(el).toBeInTheDocument();
    await expect(el.getAttribute('style')).toBeNull();
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as InlineCommand,l as __namedExportsOrder,s as default};