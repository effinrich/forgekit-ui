import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./pagination-b3rrXs5z.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/pagination/pagination.stories.tsx`,d={title:`DesignSystem/Navigation/Pagination`,tags:[`autodocs`]},f={render:()=>(0,o.jsxDEV)(a.Root,{count:50,pageSize:10,siblingCount:1,defaultPage:1,children:[(0,o.jsxDEV)(a.PrevTrigger,{children:`Prev`},void 0,!1,{fileName:u,lineNumber:16,columnNumber:7},void 0),(0,o.jsxDEV)(a.Context,{children:e=>e.pages.map((e,t)=>e.type===`page`?(0,o.jsxDEV)(a.Item,{...e,children:e.value},t,!1,{fileName:u,lineNumber:21,columnNumber:15},void 0):(0,o.jsxDEV)(a.Ellipsis,{index:t,children:`…`},t,!1,{fileName:u,lineNumber:25,columnNumber:15},void 0))},void 0,!1,{fileName:u,lineNumber:17,columnNumber:7},void 0),(0,o.jsxDEV)(a.NextTrigger,{children:`Next`},void 0,!1,{fileName:u,lineNumber:32,columnNumber:7},void 0)]},void 0,!0,{fileName:u,lineNumber:15,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=l(e).getByRole(`button`,{name:`page 2`});await c.click(t),await s(t).toHaveAttribute(`aria-current`,`page`)}},p=[`NavigatePages`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Pagination.Root count={50} pageSize={10} siblingCount={1} defaultPage={1}>
      <Pagination.PrevTrigger>Prev</Pagination.PrevTrigger>
      <Pagination.Context>
        {(pagination) =>
          pagination.pages.map((page, index) =>
            page.type === 'page' ? (
              <Pagination.Item key={index} {...page}>
                {page.value}
              </Pagination.Item>
            ) : (
              <Pagination.Ellipsis key={index} index={index}>
                &#8230;
              </Pagination.Ellipsis>
            )
          )
        }
      </Pagination.Context>
      <Pagination.NextTrigger>Next</Pagination.NextTrigger>
    </Pagination.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page2 = canvas.getByRole('button', { name: 'page 2' });
    await userEvent.click(page2);
    await expect(page2).toHaveAttribute('aria-current', 'page');
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as NavigatePages,p as __namedExportsOrder,d as default};