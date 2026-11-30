import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./architecture-view-B5W6S3N_.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Studio/ArchitectureView`,component:i},l={play:async({canvasElement:e})=>{let t=s(e),n=t.getByRole(`textbox`,{name:/Search component recipes/i});await o.type(n,`Table`),await o.click(t.getByRole(`button`,{name:/^Table\b/})),await a(t.getByText(/High-density data table with tabular numerals/i)).toBeInTheDocument(),await o.click(t.getByRole(`button`,{name:/Copy TSX/i})),await a(t.getByRole(`button`,{name:/Copied/i})).toBeInTheDocument()}},u=[`InspectRecipeAndCopySnippet`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const searchInput = canvas.getByRole('textbox', { name: /Search component recipes/i });
    await userEvent.type(searchInput, 'Table');

    await userEvent.click(canvas.getByRole('button', { name: /^Table\\b/ }));
    await expect(
      canvas.getByText(/High-density data table with tabular numerals/i)
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: /Copy TSX/i }));
    await expect(canvas.getByRole('button', { name: /Copied/i })).toBeInTheDocument();
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as InspectRecipeAndCopySnippet,u as __namedExportsOrder,c as default};