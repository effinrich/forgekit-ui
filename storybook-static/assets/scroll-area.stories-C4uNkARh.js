import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./scroll-area-CZ0zIkwm.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/scroll-area/scroll-area.stories.tsx`,f={title:`DesignSystem/DataDisplay/ScrollArea`,tags:[`autodocs`]},p=[`bg.canvas`,`bg.panel`,`bg.subtle`,`bg.muted`,`fg.strong`,`fg.default`,`fg.muted`,`border.default`,`border.strong`,`accent.default`,`accent.hover`],m={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`xs`}),children:(0,c.jsxDEV)(s.Root,{children:[(0,c.jsxDEV)(s.Viewport,{children:(0,c.jsxDEV)(s.Content,{children:(0,c.jsxDEV)(`div`,{className:r({display:`flex`,flexDirection:`column`,gap:`2`}),children:p.map(e=>(0,c.jsxDEV)(`div`,{className:r({fontFamily:`mono`,fontSize:`xs`,color:`fg.default`,py:`1`,borderBottomWidth:`1px`,borderBottomStyle:`solid`,borderBottomColor:`border.default`}),children:e},e,!1,{fileName:d,lineNumber:36,columnNumber:17},void 0))},void 0,!1,{fileName:d,lineNumber:34,columnNumber:13},void 0)},void 0,!1,{fileName:d,lineNumber:33,columnNumber:11},void 0)},void 0,!1,{fileName:d,lineNumber:32,columnNumber:9},void 0),(0,c.jsxDEV)(s.Scrollbar,{orientation:`vertical`,children:(0,c.jsxDEV)(s.Thumb,{},void 0,!1,{fileName:d,lineNumber:55,columnNumber:11},void 0)},void 0,!1,{fileName:d,lineNumber:54,columnNumber:9},void 0),(0,c.jsxDEV)(s.Corner,{},void 0,!1,{fileName:d,lineNumber:57,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:31,columnNumber:7},void 0)},void 0,!1,{fileName:d,lineNumber:30,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByText(`bg.canvas`)).toBeInTheDocument(),await l(t.getByText(`accent.hover`)).toBeInTheDocument()}},h=[`ScrollableTokenList`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <ScrollArea.Root>
        <ScrollArea.Viewport>
          <ScrollArea.Content>
            <div className={css({ display: 'flex', flexDirection: 'column', gap: '2' })}>
              {tokens.map((token) => (
                <div
                  key={token}
                  className={css({
                    fontFamily: 'mono',
                    fontSize: 'xs',
                    color: 'fg.default',
                    py: '1',
                    borderBottomWidth: '1px',
                    borderBottomStyle: 'solid',
                    borderBottomColor: 'border.default',
                  })}
                >
                  {token}
                </div>
              ))}
            </div>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </ScrollArea.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('bg.canvas')).toBeInTheDocument();
    await expect(canvas.getByText('accent.hover')).toBeInTheDocument();
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as ScrollableTokenList,h as __namedExportsOrder,f as default};