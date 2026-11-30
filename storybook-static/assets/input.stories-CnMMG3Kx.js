import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./input-FPDoIb0G.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`DesignSystem/Form/Input`,component:i,tags:[`autodocs`],args:{placeholder:`Search design tokens...`,"aria-label":`Token search`}},l={play:async({canvasElement:e})=>{let t=s(e).getByLabelText(`Token search`);await a(t.getAttribute(`style`)).toBeNull(),await o.type(t,`accent.default`),await a(t).toHaveValue(`accent.default`)}},u=[`TypeIntoInput`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Token search');
    await expect(input.getAttribute('style')).toBeNull();
    await userEvent.type(input, 'accent.default');
    await expect(input).toHaveValue('accent.default');
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as TypeIntoInput,u as __namedExportsOrder,c as default};