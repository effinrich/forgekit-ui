import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./textarea-BY_kupro.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`DesignSystem/Form/Textarea`,component:i,tags:[`autodocs`],args:{placeholder:`Paste recipe notes...`,"aria-label":`Recipe notes`,resizeMode:`vertical`}},l={play:async({canvasElement:e})=>{let t=s(e).getByLabelText(`Recipe notes`);await a(t).toHaveAttribute(`data-resize`,`vertical`),await o.type(t,`Migrated defineParts to slots.`),await a(t).toHaveValue(`Migrated defineParts to slots.`)}},u=[`TypeNotes`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvas.getByLabelText('Recipe notes');
    await expect(area).toHaveAttribute('data-resize', 'vertical');
    await userEvent.type(area, 'Migrated defineParts to slots.');
    await expect(area).toHaveValue('Migrated defineParts to slots.');
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as TypeNotes,u as __namedExportsOrder,c as default};