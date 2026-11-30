import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./link-CUwtQWOM.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`DesignSystem/Primitives/Link`,component:i,tags:[`autodocs`],args:{href:`#migration-guide`,children:`Read Panda v2 Migration Guide`,current:!0}},c={play:async({canvasElement:e})=>{let t=o(e).getByRole(`link`,{name:`Read Panda v2 Migration Guide`});await a(t).toHaveAttribute(`data-current`,``),await a(t.getAttribute(`style`)).toBeNull()}},l=[`CurrentLink`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: 'Read Panda v2 Migration Guide' });
    await expect(link).toHaveAttribute('data-current', '');
    await expect(link.getAttribute('style')).toBeNull();
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as CurrentLink,l as __namedExportsOrder,s as default};