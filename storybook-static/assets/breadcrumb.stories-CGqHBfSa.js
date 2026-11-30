import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./chevron-right-534i4gp0.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./breadcrumb-Cjm0I3JI.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/breadcrumb/breadcrumb.stories.tsx`,m={title:`DesignSystem/Navigation/Breadcrumb`,tags:[`autodocs`]},h={render:()=>(0,u.jsxDEV)(l.Root,{"aria-label":`Breadcrumb`,children:(0,u.jsxDEV)(l.List,{children:[(0,u.jsxDEV)(l.Item,{children:[(0,u.jsxDEV)(l.Link,{href:`#studio`,children:`Studio`},void 0,!1,{fileName:p,lineNumber:20,columnNumber:11},void 0),(0,u.jsxDEV)(l.Separator,{"aria-hidden":`true`,children:(0,u.jsxDEV)(i,{className:a({h:`3.5`,w:`3.5`})},void 0,!1,{fileName:p,lineNumber:22,columnNumber:13},void 0)},void 0,!1,{fileName:p,lineNumber:21,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:19,columnNumber:9},void 0),(0,u.jsxDEV)(l.Item,{children:[(0,u.jsxDEV)(l.Link,{href:`#components`,children:`Components`},void 0,!1,{fileName:p,lineNumber:26,columnNumber:11},void 0),(0,u.jsxDEV)(l.Separator,{"aria-hidden":`true`,children:(0,u.jsxDEV)(i,{className:a({h:`3.5`,w:`3.5`})},void 0,!1,{fileName:p,lineNumber:28,columnNumber:13},void 0)},void 0,!1,{fileName:p,lineNumber:27,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:25,columnNumber:9},void 0),(0,u.jsxDEV)(l.Item,{children:(0,u.jsxDEV)(l.CurrentPage,{"aria-current":`page`,children:`Breadcrumb`},void 0,!1,{fileName:p,lineNumber:32,columnNumber:11},void 0)},void 0,!1,{fileName:p,lineNumber:31,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:p,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await d(t.getByRole(`navigation`,{name:`Breadcrumb`})).toBeInTheDocument(),await d(t.getByText(`Breadcrumb`)).toHaveAttribute(`aria-current`,`page`)}},g=[`HierarchicalTrail`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Breadcrumb.Root aria-label="Breadcrumb">
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#studio">Studio</Breadcrumb.Link>
          <Breadcrumb.Separator aria-hidden="true">
            <ChevronRight className={css({ h: '3.5', w: '3.5' })} />
          </Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#components">Components</Breadcrumb.Link>
          <Breadcrumb.Separator aria-hidden="true">
            <ChevronRight className={css({ h: '3.5', w: '3.5' })} />
          </Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.CurrentPage aria-current="page">Breadcrumb</Breadcrumb.CurrentPage>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    await expect(canvas.getByText('Breadcrumb')).toHaveAttribute('aria-current', 'page');
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as HierarchicalTrail,g as __namedExportsOrder,m as default};