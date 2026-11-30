import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./text-a7OPHcEU.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`DesignSystem/Primitives/Text`,component:i,tags:[`autodocs`],args:{children:`Static atomic CSS extracted via Rust/Oxc with zero runtime style attributes.`,size:`sm`,tone:`muted`,truncate:!0}},c={play:async({canvasElement:e})=>{let t=o(e).getByText(/Static atomic CSS extracted/i);await a(t).toHaveAttribute(`data-truncate`,``),await a(t.getAttribute(`style`)).toBeNull()}},l=[`TruncatedText`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText(/Static atomic CSS extracted/i);
    await expect(el).toHaveAttribute('data-truncate', '');
    await expect(el.getAttribute('style')).toBeNull();
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as TruncatedText,l as __namedExportsOrder,s as default};