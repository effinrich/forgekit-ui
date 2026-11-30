import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./tokens-view-Bp86QPzC.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Studio/TokensView`,component:i},l={play:async({canvasElement:e})=>{let t=s(e);await a(t.getByText(`bg.panel`)).toBeInTheDocument(),await o.click(t.getByRole(`tab`,{name:`Color Scales`})),await a(t.getByText(`obsidian.950`)).toBeInTheDocument(),await a(t.getByText(`alabaster.0`)).toBeInTheDocument(),await o.click(t.getByRole(`tab`,{name:`Typography`})),await a(t.getByText(`Plus Jakarta Sans — Headings & Section Titles`)).toBeInTheDocument()}},u=[`InspectSemanticAndScaleTokens`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('bg.panel')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'Color Scales' }));
    await expect(canvas.getByText('obsidian.950')).toBeInTheDocument();
    await expect(canvas.getByText('alabaster.0')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'Typography' }));
    await expect(
      canvas.getByText('Plus Jakarta Sans — Headings & Section Titles')
    ).toBeInTheDocument();
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as InspectSemanticAndScaleTokens,u as __namedExportsOrder,c as default};