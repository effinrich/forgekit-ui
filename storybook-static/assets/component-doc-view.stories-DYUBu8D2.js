import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./component-doc-view-Blbcqhy8.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),t(),{expect:a,fn:o,userEvent:s,waitFor:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Features/ComponentDocView`,component:i,args:{componentId:`accordion`,onNavigate:o()}},d={play:async({canvasElement:e,args:t})=>{let n=l(e);await a(n.getByRole(`heading`,{name:`Accordion`,level:1})).toBeInTheDocument(),await a(n.getByRole(`heading`,{name:/Anatomy & Parts/i})).toBeInTheDocument(),await a(n.getByText(`Accordion.Root`)).toBeInTheDocument(),await s.click(n.getByRole(`tab`,{name:`Usage`})),await a(n.getByText(/import \{ Accordion \}/i)).toBeInTheDocument(),await s.click(n.getByRole(`tab`,{name:`Recipe Source`})),await c(()=>{a(n.getByText(/accordionRecipe/i)).toBeInTheDocument()});let r=n.getByRole(`navigation`,{name:/Adjacent components/i}),i=l(r).getAllByRole(`button`);await s.click(i[i.length-1]),await a(t.onNavigate).toHaveBeenCalled()}},f=[`PreviewUsageRecipeAndAnatomy`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('heading', { name: 'Accordion', level: 1 })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: /Anatomy & Parts/i })).toBeInTheDocument();
    await expect(canvas.getByText('Accordion.Root')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'Usage' }));
    await expect(canvas.getByText(/import \\{ Accordion \\}/i)).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'Recipe Source' }));
    await waitFor(() => {
      expect(canvas.getByText(/accordionRecipe/i)).toBeInTheDocument();
    });

    const pager = canvas.getByRole('navigation', { name: /Adjacent components/i });
    const nextButtons = within(pager).getAllByRole('button');
    await userEvent.click(nextButtons[nextButtons.length - 1]);
    await expect(args.onNavigate).toHaveBeenCalled();
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as PreviewUsageRecipeAndAnatomy,f as __namedExportsOrder,u as default};