import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./catalog-view-DLAGINNY.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Studio/CatalogView`,component:i},l={play:async({canvasElement:e})=>{let t=s(e);await a(t.getByRole(`heading`,{name:`Component Library`})).toBeInTheDocument(),await o.click(t.getByRole(`tab`,{name:/Form Controls/i})),await a(t.getByText(`Preset Namespace`)).toBeInTheDocument(),await o.click(t.getByRole(`tab`,{name:/Data Display/i})),await a(t.getByText(`Panda CSS v2 Extraction`)).toBeInTheDocument();let n=t.getByRole(`textbox`,{name:/Filter components/i});await o.type(n,`Table`),await a(t.getByRole(`heading`,{name:`Table`})).toBeInTheDocument(),await o.click(t.getByRole(`button`,{name:/Clear component filter/i})),await a(t.getByText(`Panda CSS v2 Extraction`)).toBeInTheDocument()}},u=[`BrowseAndFilterCategories`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('heading', { name: 'Component Library' })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: /Form Controls/i }));
    await expect(canvas.getByText('Preset Namespace')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: /Data Display/i }));
    await expect(canvas.getByText('Panda CSS v2 Extraction')).toBeInTheDocument();

    const searchInput = canvas.getByRole('textbox', { name: /Filter components/i });
    await userEvent.type(searchInput, 'Table');
    await expect(canvas.getByRole('heading', { name: 'Table' })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: /Clear component filter/i }));
    await expect(canvas.getByText('Panda CSS v2 Extraction')).toBeInTheDocument();
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as BrowseAndFilterCategories,u as __namedExportsOrder,c as default};