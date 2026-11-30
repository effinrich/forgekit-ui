import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./sidebar-nav-DbiWa2m_.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/sidebar-nav/sidebar-nav.stories.tsx`,f={title:`DesignSystem/Navigation/SidebarNav`,tags:[`autodocs`]},p={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`xs`}),children:(0,c.jsxDEV)(s.Root,{"aria-label":`Documentation sections`,children:[(0,c.jsxDEV)(s.Group,{children:[(0,c.jsxDEV)(s.GroupLabel,{children:`Foundations`},void 0,!1,{fileName:d,lineNumber:19,columnNumber:11},void 0),(0,c.jsxDEV)(s.List,{children:[(0,c.jsxDEV)(s.Item,{children:(0,c.jsxDEV)(s.Link,{href:`#tokens`,"aria-current":`page`,children:[(0,c.jsxDEV)(`span`,{children:`Design Tokens`},void 0,!1,{fileName:d,lineNumber:23,columnNumber:17},void 0),(0,c.jsxDEV)(s.Badge,{children:`36`},void 0,!1,{fileName:d,lineNumber:24,columnNumber:17},void 0)]},void 0,!0,{fileName:d,lineNumber:22,columnNumber:15},void 0)},void 0,!1,{fileName:d,lineNumber:21,columnNumber:13},void 0),(0,c.jsxDEV)(s.Item,{children:(0,c.jsxDEV)(s.Link,{href:`#typography`,children:[(0,c.jsxDEV)(`span`,{children:`Typography`},void 0,!1,{fileName:d,lineNumber:29,columnNumber:17},void 0),(0,c.jsxDEV)(s.Badge,{children:`8`},void 0,!1,{fileName:d,lineNumber:30,columnNumber:17},void 0)]},void 0,!0,{fileName:d,lineNumber:28,columnNumber:15},void 0)},void 0,!1,{fileName:d,lineNumber:27,columnNumber:13},void 0)]},void 0,!0,{fileName:d,lineNumber:20,columnNumber:11},void 0)]},void 0,!0,{fileName:d,lineNumber:18,columnNumber:9},void 0),(0,c.jsxDEV)(s.Group,{children:[(0,c.jsxDEV)(s.GroupLabel,{children:`Library`},void 0,!1,{fileName:d,lineNumber:36,columnNumber:11},void 0),(0,c.jsxDEV)(s.List,{children:(0,c.jsxDEV)(s.Item,{children:(0,c.jsxDEV)(s.Link,{href:`#components`,children:[(0,c.jsxDEV)(`span`,{children:`Components`},void 0,!1,{fileName:d,lineNumber:40,columnNumber:17},void 0),(0,c.jsxDEV)(s.Badge,{children:`84`},void 0,!1,{fileName:d,lineNumber:41,columnNumber:17},void 0)]},void 0,!0,{fileName:d,lineNumber:39,columnNumber:15},void 0)},void 0,!1,{fileName:d,lineNumber:38,columnNumber:13},void 0)},void 0,!1,{fileName:d,lineNumber:37,columnNumber:11},void 0)]},void 0,!0,{fileName:d,lineNumber:35,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:17,columnNumber:7},void 0)},void 0,!1,{fileName:d,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByRole(`navigation`,{name:`Documentation sections`})).toBeInTheDocument(),await l(t.getByRole(`link`,{name:/Design Tokens/i})).toHaveAttribute(`aria-current`,`page`)}},m=[`GroupedSectionNavigation`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <SidebarNav.Root aria-label="Documentation sections">
        <SidebarNav.Group>
          <SidebarNav.GroupLabel>Foundations</SidebarNav.GroupLabel>
          <SidebarNav.List>
            <SidebarNav.Item>
              <SidebarNav.Link href="#tokens" aria-current="page">
                <span>Design Tokens</span>
                <SidebarNav.Badge>36</SidebarNav.Badge>
              </SidebarNav.Link>
            </SidebarNav.Item>
            <SidebarNav.Item>
              <SidebarNav.Link href="#typography">
                <span>Typography</span>
                <SidebarNav.Badge>8</SidebarNav.Badge>
              </SidebarNav.Link>
            </SidebarNav.Item>
          </SidebarNav.List>
        </SidebarNav.Group>
        <SidebarNav.Group>
          <SidebarNav.GroupLabel>Library</SidebarNav.GroupLabel>
          <SidebarNav.List>
            <SidebarNav.Item>
              <SidebarNav.Link href="#components">
                <span>Components</span>
                <SidebarNav.Badge>84</SidebarNav.Badge>
              </SidebarNav.Link>
            </SidebarNav.Item>
          </SidebarNav.List>
        </SidebarNav.Group>
      </SidebarNav.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('navigation', { name: 'Documentation sections' })
    ).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: /Design Tokens/i })).toHaveAttribute(
      'aria-current',
      'page'
    );
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as GroupedSectionNavigation,m as __namedExportsOrder,f as default};