import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./separator-CrThTj3S.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/separator/separator.stories.tsx`,f={title:`DesignSystem/Primitives/Separator`,tags:[`autodocs`]},p={render:()=>(0,c.jsxDEV)(`div`,{className:r({display:`flex`,flexDirection:`column`,gap:`4`,maxW:`md`}),children:[(0,c.jsxDEV)(s.Root,{tone:`default`,children:(0,c.jsxDEV)(s.Line,{},void 0,!1,{fileName:d,lineNumber:18,columnNumber:9},void 0)},void 0,!1,{fileName:d,lineNumber:17,columnNumber:7},void 0),(0,c.jsxDEV)(s.Root,{tone:`strong`,children:[(0,c.jsxDEV)(s.Line,{},void 0,!1,{fileName:d,lineNumber:21,columnNumber:9},void 0),(0,c.jsxDEV)(s.Label,{children:`Semantic Boundary`},void 0,!1,{fileName:d,lineNumber:22,columnNumber:9},void 0),(0,c.jsxDEV)(s.Line,{},void 0,!1,{fileName:d,lineNumber:23,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:20,columnNumber:7},void 0),(0,c.jsxDEV)(`div`,{className:r({display:`flex`,alignItems:`center`,gap:`3`,h:`6`}),children:[(0,c.jsxDEV)(`span`,{className:r({fontSize:`xs`,color:`fg.muted`}),children:`Tokens`},void 0,!1,{fileName:d,lineNumber:26,columnNumber:9},void 0),(0,c.jsxDEV)(s.Root,{orientation:`vertical`,tone:`default`,children:(0,c.jsxDEV)(s.Line,{},void 0,!1,{fileName:d,lineNumber:28,columnNumber:11},void 0)},void 0,!1,{fileName:d,lineNumber:27,columnNumber:9},void 0),(0,c.jsxDEV)(`span`,{className:r({fontSize:`xs`,color:`fg.muted`}),children:`Recipes`},void 0,!1,{fileName:d,lineNumber:30,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:25,columnNumber:7},void 0)]},void 0,!0,{fileName:d,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByText(`Semantic Boundary`)).toBeInTheDocument(),await l(t.getAllByRole(`separator`).length).toBeGreaterThanOrEqual(3)}},m=[`OrientationsAndLabel`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '4', maxW: 'md' })}>
      <Separator.Root tone="default">
        <Separator.Line />
      </Separator.Root>
      <Separator.Root tone="strong">
        <Separator.Line />
        <Separator.Label>Semantic Boundary</Separator.Label>
        <Separator.Line />
      </Separator.Root>
      <div className={css({ display: 'flex', alignItems: 'center', gap: '3', h: '6' })}>
        <span className={css({ fontSize: 'xs', color: 'fg.muted' })}>Tokens</span>
        <Separator.Root orientation="vertical" tone="default">
          <Separator.Line />
        </Separator.Root>
        <span className={css({ fontSize: 'xs', color: 'fg.muted' })}>Recipes</span>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Semantic Boundary')).toBeInTheDocument();
    await expect(canvas.getAllByRole('separator').length).toBeGreaterThanOrEqual(3);
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as OrientationsAndLabel,m as __namedExportsOrder,f as default};