import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./table-i-3866Mp.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l=`/app/applet/src/shared/ui/table/table.stories.tsx`,u=[{name:`Button`,engine:`Panda cva`,status:`Ready`},{name:`Dialog`,engine:`Ark UI + sva`,status:`Ready`},{name:`DatePicker`,engine:`Ark UI + sva`,status:`Ready`}],d={title:`DesignSystem/DataDisplay/Table`,tags:[`autodocs`]},f={render:()=>(0,o.jsxDEV)(a.Root,{children:[(0,o.jsxDEV)(a.Caption,{children:`Sample component recipe inventory`},void 0,!1,{fileName:l,lineNumber:22,columnNumber:7},void 0),(0,o.jsxDEV)(a.Head,{children:(0,o.jsxDEV)(a.Row,{children:[(0,o.jsxDEV)(a.Header,{children:`Component`},void 0,!1,{fileName:l,lineNumber:25,columnNumber:11},void 0),(0,o.jsxDEV)(a.Header,{children:`Engine`},void 0,!1,{fileName:l,lineNumber:26,columnNumber:11},void 0),(0,o.jsxDEV)(a.Header,{children:`Status`},void 0,!1,{fileName:l,lineNumber:27,columnNumber:11},void 0)]},void 0,!0,{fileName:l,lineNumber:24,columnNumber:9},void 0)},void 0,!1,{fileName:l,lineNumber:23,columnNumber:7},void 0),(0,o.jsxDEV)(a.Body,{children:u.map(e=>(0,o.jsxDEV)(a.Row,{children:[(0,o.jsxDEV)(a.Cell,{children:e.name},void 0,!1,{fileName:l,lineNumber:33,columnNumber:13},void 0),(0,o.jsxDEV)(a.Cell,{children:e.engine},void 0,!1,{fileName:l,lineNumber:34,columnNumber:13},void 0),(0,o.jsxDEV)(a.Cell,{children:e.status},void 0,!1,{fileName:l,lineNumber:35,columnNumber:13},void 0)]},e.name,!0,{fileName:l,lineNumber:32,columnNumber:11},void 0))},void 0,!1,{fileName:l,lineNumber:30,columnNumber:7},void 0)]},void 0,!0,{fileName:l,lineNumber:21,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=c(e);await s(t.getByRole(`table`)).toBeVisible(),await s(t.getAllByRole(`row`)).toHaveLength(4)}},p=[`AuditTable`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Table.Root>
      <Table.Caption>Sample component recipe inventory</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.Header>Component</Table.Header>
          <Table.Header>Engine</Table.Header>
          <Table.Header>Status</Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name}>
            <Table.Cell>{row.name}</Table.Cell>
            <Table.Cell>{row.engine}</Table.Cell>
            <Table.Cell>{row.status}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('table')).toBeVisible();
    await expect(canvas.getAllByRole('row')).toHaveLength(4);
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as AuditTable,p as __namedExportsOrder,d as default};