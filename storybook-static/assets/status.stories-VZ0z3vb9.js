import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./status-CRIUP82A.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/status/status.stories.tsx`,f={title:`DesignSystem/Primitives/Status`,tags:[`autodocs`]},p={render:()=>(0,c.jsxDEV)(`div`,{className:r({display:`flex`,flexWrap:`wrap`,gap:`4`}),children:[(0,c.jsxDEV)(s.Root,{tone:`emerald`,children:[(0,c.jsxDEV)(s.Dot,{children:(0,c.jsxDEV)(s.Pulse,{},void 0,!1,{fileName:d,lineNumber:19,columnNumber:11},void 0)},void 0,!1,{fileName:d,lineNumber:18,columnNumber:9},void 0),(0,c.jsxDEV)(s.Label,{children:`CSSgen Operational`},void 0,!1,{fileName:d,lineNumber:21,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:17,columnNumber:7},void 0),(0,c.jsxDEV)(s.Root,{tone:`amber`,children:[(0,c.jsxDEV)(s.Dot,{},void 0,!1,{fileName:d,lineNumber:24,columnNumber:9},void 0),(0,c.jsxDEV)(s.Label,{children:`Pending Review`},void 0,!1,{fileName:d,lineNumber:25,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:23,columnNumber:7},void 0),(0,c.jsxDEV)(s.Root,{tone:`crimson`,children:[(0,c.jsxDEV)(s.Dot,{},void 0,!1,{fileName:d,lineNumber:28,columnNumber:9},void 0),(0,c.jsxDEV)(s.Label,{children:`Lint Violation`},void 0,!1,{fileName:d,lineNumber:29,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:27,columnNumber:7},void 0),(0,c.jsxDEV)(s.Root,{tone:`neutral`,size:`sm`,children:[(0,c.jsxDEV)(s.Dot,{},void 0,!1,{fileName:d,lineNumber:32,columnNumber:9},void 0),(0,c.jsxDEV)(s.Label,{children:`Idle`},void 0,!1,{fileName:d,lineNumber:33,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:31,columnNumber:7},void 0)]},void 0,!0,{fileName:d,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByText(`CSSgen Operational`)).toBeInTheDocument(),await l(t.getByText(`Lint Violation`)).toBeInTheDocument()}},m=[`LiveSystemStatuses`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '4' })}>
      <Status.Root tone="emerald">
        <Status.Dot>
          <Status.Pulse />
        </Status.Dot>
        <Status.Label>CSSgen Operational</Status.Label>
      </Status.Root>
      <Status.Root tone="amber">
        <Status.Dot />
        <Status.Label>Pending Review</Status.Label>
      </Status.Root>
      <Status.Root tone="crimson">
        <Status.Dot />
        <Status.Label>Lint Violation</Status.Label>
      </Status.Root>
      <Status.Root tone="neutral" size="sm">
        <Status.Dot />
        <Status.Label>Idle</Status.Label>
      </Status.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('CSSgen Operational')).toBeInTheDocument();
    await expect(canvas.getByText('Lint Violation')).toBeInTheDocument();
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as LiveSystemStatuses,m as __namedExportsOrder,f as default};