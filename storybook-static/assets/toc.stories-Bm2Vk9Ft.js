import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./toc-D11dgDd_.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/toc/toc.stories.tsx`,f={title:`DesignSystem/Navigation/Toc`,tags:[`autodocs`]},p=[{value:`overview`,depth:2,label:`Overview`},{value:`tokens`,depth:2,label:`Semantic Tokens`},{value:`dual-theme`,depth:3,label:`Dual-Theme Conditions`},{value:`recipes`,depth:2,label:`Slot Recipes`}],m={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`xs`}),children:(0,c.jsxDEV)(s.Root,{items:p,children:(0,c.jsxDEV)(s.Nav,{"aria-label":`On this page`,children:[(0,c.jsxDEV)(s.Title,{children:`On This Page`},void 0,!1,{fileName:d,lineNumber:26,columnNumber:11},void 0),(0,c.jsxDEV)(s.List,{children:p.map(e=>(0,c.jsxDEV)(s.Item,{item:e,children:(0,c.jsxDEV)(s.Link,{href:`#${e.value}`,children:e.label},void 0,!1,{fileName:d,lineNumber:30,columnNumber:17},void 0)},e.value,!1,{fileName:d,lineNumber:29,columnNumber:15},void 0))},void 0,!1,{fileName:d,lineNumber:27,columnNumber:11},void 0)]},void 0,!0,{fileName:d,lineNumber:25,columnNumber:9},void 0)},void 0,!1,{fileName:d,lineNumber:24,columnNumber:7},void 0)},void 0,!1,{fileName:d,lineNumber:23,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByRole(`navigation`,{name:/on this page/i})).toBeInTheDocument(),await l(t.getByRole(`link`,{name:`Semantic Tokens`})).toHaveAttribute(`href`,`#tokens`),await l(t.getByRole(`link`,{name:`Dual-Theme Conditions`})).toBeInTheDocument()}},h=[`OnThisPageOutline`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <Toc.Root items={HEADINGS}>
        <Toc.Nav aria-label="On this page">
          <Toc.Title>On This Page</Toc.Title>
          <Toc.List>
            {HEADINGS.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={\`#\${item.value}\`}>{item.label}</Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </Toc.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('navigation', { name: /on this page/i })).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: 'Semantic Tokens' })).toHaveAttribute(
      'href',
      '#tokens'
    );
    await expect(canvas.getByRole('link', { name: 'Dual-Theme Conditions' })).toBeInTheDocument();
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as OnThisPageOutline,h as __namedExportsOrder,f as default};