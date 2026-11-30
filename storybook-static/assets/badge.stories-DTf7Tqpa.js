import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./badge-BBtsRf71.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`DesignSystem/Primitives/Badge`,component:i,tags:[`autodocs`],args:{children:`Panda v2.6`,tone:`emerald`}},c={play:async({canvasElement:e})=>{let t=o(e).getByText(`Panda v2.6`);await a(t).toBeInTheDocument(),await a(t.getAttribute(`style`)).toBeNull()}},l=[`EmeraldTone`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByText('Panda v2.6');
    await expect(badge).toBeInTheDocument();
    await expect(badge.getAttribute('style')).toBeNull();
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as EmeraldTone,l as __namedExportsOrder,s as default};