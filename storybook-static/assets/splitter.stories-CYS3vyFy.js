import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./splitter-Cmy-r5GB.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=r(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l=`/app/applet/src/shared/ui/splitter/splitter.stories.tsx`,u={title:`DesignSystem/DataDisplay/Splitter`,tags:[`autodocs`]},d={render:()=>(0,o.jsxDEV)(a.Root,{panels:[{id:`tokens`},{id:`recipes`}],defaultSize:[50,50],children:[(0,o.jsxDEV)(a.Panel,{id:`tokens`,children:`Semantic Token Config`},void 0,!1,{fileName:l,lineNumber:16,columnNumber:7},void 0),(0,o.jsxDEV)(a.ResizeTrigger,{id:`tokens:recipes`,"aria-label":`Resize panels`},void 0,!1,{fileName:l,lineNumber:17,columnNumber:7},void 0),(0,o.jsxDEV)(a.Panel,{id:`recipes`,children:`Extracted Recipe Output`},void 0,!1,{fileName:l,lineNumber:18,columnNumber:7},void 0)]},void 0,!0,{fileName:l,lineNumber:15,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=c(e);await s(t.getByText(`Semantic Token Config`)).toBeVisible(),await s(t.getByText(`Extracted Recipe Output`)).toBeVisible(),await s(t.getByRole(`separator`,{name:`Resize panels`})).toBeVisible()}},f=[`HorizontalSplit`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Splitter.Root panels={[{ id: 'tokens' }, { id: 'recipes' }]} defaultSize={[50, 50]}>
      <Splitter.Panel id="tokens">Semantic Token Config</Splitter.Panel>
      <Splitter.ResizeTrigger id="tokens:recipes" aria-label="Resize panels" />
      <Splitter.Panel id="recipes">Extracted Recipe Output</Splitter.Panel>
    </Splitter.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Semantic Token Config')).toBeVisible();
    await expect(canvas.getByText('Extracted Recipe Output')).toBeVisible();
    await expect(canvas.getByRole('separator', { name: 'Resize panels' })).toBeVisible();
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as HorizontalSplit,f as __namedExportsOrder,u as default};