import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./heading-C0f8ogUH.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`DesignSystem/Primitives/Heading`,component:i,tags:[`autodocs`],args:{children:`Panda CSS v2 Token Scale`,size:`lg`}},c={play:async({canvasElement:e})=>{let t=o(e).getByRole(`heading`,{name:`Panda CSS v2 Token Scale`});await a(t).toBeInTheDocument(),await a(t.getAttribute(`style`)).toBeNull()}},l=[`LargeHeading`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', { name: 'Panda CSS v2 Token Scale' });
    await expect(heading).toBeInTheDocument();
    await expect(heading.getAttribute('style')).toBeNull();
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as LargeHeading,l as __namedExportsOrder,s as default};