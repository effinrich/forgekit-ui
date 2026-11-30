import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./chevron-right-534i4gp0.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./json-tree-view-BmFgpz8_.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/json-tree-view/json-tree-view.stories.tsx`,m={title:`DesignSystem/DataDisplay/JsonTreeView`,tags:[`autodocs`]},h={preset:`obsidianPreset`,components:70,zeroInlineStyles:!0,themes:{obsidian:`#090C10`,light:`#F8FAFC`}},g={render:()=>(0,u.jsxDEV)(`div`,{className:a({maxW:`md`}),children:(0,u.jsxDEV)(l.Root,{data:h,defaultExpandedDepth:2,children:(0,u.jsxDEV)(l.Tree,{arrow:(0,u.jsxDEV)(i,{className:a({h:`3`,w:`3`}),"aria-hidden":`true`},void 0,!1,{fileName:p,lineNumber:30,columnNumber:18},void 0)},void 0,!1,{fileName:p,lineNumber:29,columnNumber:9},void 0)},void 0,!1,{fileName:p,lineNumber:28,columnNumber:7},void 0)},void 0,!1,{fileName:p,lineNumber:27,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await d(t.getByText(`"obsidianPreset"`)).toBeInTheDocument(),await d(t.getByText(`"#090C10"`)).toBeInTheDocument()}},_=[`InspectTokenTree`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'md' })}>
      <JsonTreeView.Root data={SAMPLE_TOKENS} defaultExpandedDepth={2}>
        <JsonTreeView.Tree
          arrow={<ChevronRight className={css({ h: '3', w: '3' })} aria-hidden="true" />}
        />
      </JsonTreeView.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('"obsidianPreset"')).toBeInTheDocument();
    await expect(canvas.getByText('"#090C10"')).toBeInTheDocument();
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as InspectTokenTree,_ as __namedExportsOrder,m as default};