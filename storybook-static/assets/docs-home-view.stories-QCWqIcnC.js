import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./docs-home-view-DxM2gKFL.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),t(),{expect:a,fn:o,userEvent:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Features/DocsHomeView`,component:i,args:{onNavigate:o()}},u={play:async({canvasElement:e,args:t})=>{let n=c(e);await a(n.getByRole(`heading`,{name:/ForgeKit UI — Accessible primitives/i})).toBeInTheDocument(),await a(n.getByText(`Platform Pillars`)).toBeInTheDocument(),await a(n.getByText(`Primitives`)).toBeInTheDocument(),await a(n.getByText(`Form Controls`)).toBeInTheDocument(),await s.click(n.getByRole(`button`,{name:/Open Theme Builder/i})),await a(t.onNavigate).toHaveBeenCalledWith({kind:`themes`}),await s.click(n.getByRole(`button`,{name:/AI & MCP Setup/i})),await a(t.onNavigate).toHaveBeenCalledWith({kind:`ai-mcp`})}},d=[`OverviewAndNavigation`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', { name: /ForgeKit UI — Accessible primitives/i })
    ).toBeInTheDocument();
    await expect(canvas.getByText('Platform Pillars')).toBeInTheDocument();
    await expect(canvas.getByText('Primitives')).toBeInTheDocument();
    await expect(canvas.getByText('Form Controls')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: /Open Theme Builder/i }));
    await expect(args.onNavigate).toHaveBeenCalledWith({ kind: 'themes' });

    await userEvent.click(canvas.getByRole('button', { name: /AI & MCP Setup/i }));
    await expect(args.onNavigate).toHaveBeenCalledWith({ kind: 'ai-mcp' });
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as OverviewAndNavigation,d as __namedExportsOrder,l as default};