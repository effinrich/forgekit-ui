import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./ai-mcp-view-CJ3tLzx9.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Features/AiMcpView`,component:i},l={play:async({canvasElement:e})=>{let t=s(e);await a(t.getByRole(`heading`,{name:/AI, Skills & MCP Hub/i})).toBeInTheDocument(),await a(t.getByText(`npx -y @ark-ui/mcp`)).toBeInTheDocument(),await a(t.getByText(`npx -y @pandacss/mcp`)).toBeInTheDocument(),await a(t.getByText(`list_components`)).toBeInTheDocument(),await o.click(t.getByRole(`tab`,{name:`Cursor`})),await a(t.getByText(/\.cursor\/mcp\.json/i)).toBeInTheDocument(),await o.click(t.getByRole(`tab`,{name:`llms.txt`})),await a(t.getByText(/\/llms\.txt · forgekit:\/\/llms/i)).toBeInTheDocument(),await o.click(t.getByRole(`tab`,{name:`llms-full.txt`})),await a(t.getByText(/Full 84-component API & token manual/i)).toBeInTheDocument()}},u=[`UpstreamMcpAndGeneratedArtifacts`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', { name: /AI, Skills & MCP Hub/i })
    ).toBeInTheDocument();
    await expect(canvas.getByText('npx -y @ark-ui/mcp')).toBeInTheDocument();
    await expect(canvas.getByText('npx -y @pandacss/mcp')).toBeInTheDocument();
    await expect(canvas.getByText('list_components')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'Cursor' }));
    await expect(canvas.getByText(/\\.cursor\\/mcp\\.json/i)).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'llms.txt' }));
    await expect(canvas.getByText(/\\/llms\\.txt · forgekit:\\/\\/llms/i)).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'llms-full.txt' }));
    await expect(canvas.getByText(/Full 84-component API & token manual/i)).toBeInTheDocument();
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as UpstreamMcpAndGeneratedArtifacts,u as __namedExportsOrder,c as default};