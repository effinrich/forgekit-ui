import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./marquee-sw-kKoa3.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/marquee/marquee.stories.tsx`,f={title:`DesignSystem/DataDisplay/Marquee`,tags:[`autodocs`]},p=[`bg.canvas`,`bg.panel`,`fg.strong`,`accent.default`,`border.strong`,`shadows.elevated`],m={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`lg`}),children:(0,c.jsxDEV)(s.Root,{pauseOnInteraction:!0,children:[(0,c.jsxDEV)(s.Edge,{side:`start`},void 0,!1,{fileName:d,lineNumber:27,columnNumber:9},void 0),(0,c.jsxDEV)(s.Viewport,{children:(0,c.jsxDEV)(s.Content,{children:p.map(e=>(0,c.jsxDEV)(s.Item,{children:e},e,!1,{fileName:d,lineNumber:31,columnNumber:15},void 0))},void 0,!1,{fileName:d,lineNumber:29,columnNumber:11},void 0)},void 0,!1,{fileName:d,lineNumber:28,columnNumber:9},void 0),(0,c.jsxDEV)(s.Edge,{side:`end`},void 0,!1,{fileName:d,lineNumber:35,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:26,columnNumber:7},void 0)},void 0,!1,{fileName:d,lineNumber:25,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByRole(`region`,{name:`Marquee content`})).toBeInTheDocument(),await l(t.getAllByText(`accent.default`).length).toBeGreaterThanOrEqual(1)}},h=[`SemanticTokenTicker`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'lg' })}>
      <Marquee.Root pauseOnInteraction>
        <Marquee.Edge side="start" />
        <Marquee.Viewport>
          <Marquee.Content>
            {TOKENS.map((token) => (
              <Marquee.Item key={token}>{token}</Marquee.Item>
            ))}
          </Marquee.Content>
        </Marquee.Viewport>
        <Marquee.Edge side="end" />
      </Marquee.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('region', { name: 'Marquee content' })).toBeInTheDocument();
    await expect(canvas.getAllByText('accent.default').length).toBeGreaterThanOrEqual(1);
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as SemanticTokenTicker,h as __namedExportsOrder,f as default};