import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./kbd-C2FEyNxq.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`DesignSystem/Primitives/Kbd`,component:i,tags:[`autodocs`],args:{children:`Cmd + K`,size:`md`}},c={play:async({canvasElement:e})=>{let t=o(e).getByText(`Cmd + K`);await a(t).toBeInTheDocument(),await a(t.getAttribute(`style`)).toBeNull()}},l=[`ShortcutKey`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText('Cmd + K');
    await expect(el).toBeInTheDocument();
    await expect(el.getAttribute('style')).toBeNull();
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as ShortcutKey,l as __namedExportsOrder,s as default};