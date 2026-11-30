import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{t as r}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as i,t as a}from"./segment-group-DwDS9qVN.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/segment-group/segment-group.stories.tsx`,d=[{label:`All`,value:`all`},{label:`Primitives`,value:`primitives`},{label:`Overlays`,value:`overlays`}],f={title:`DesignSystem/Navigation/SegmentGroup`,tags:[`autodocs`]},p={render:()=>(0,o.jsxDEV)(a.Root,{defaultValue:`all`,children:[(0,o.jsxDEV)(a.Indicator,{},void 0,!1,{fileName:u,lineNumber:22,columnNumber:7},void 0),d.map(e=>(0,o.jsxDEV)(a.Item,{value:e.value,children:[(0,o.jsxDEV)(a.ItemText,{children:e.label},void 0,!1,{fileName:u,lineNumber:25,columnNumber:11},void 0),(0,o.jsxDEV)(a.ItemControl,{},void 0,!1,{fileName:u,lineNumber:26,columnNumber:11},void 0),(0,o.jsxDEV)(a.ItemHiddenInput,{},void 0,!1,{fileName:u,lineNumber:27,columnNumber:11},void 0)]},e.value,!0,{fileName:u,lineNumber:24,columnNumber:9},void 0))]},void 0,!0,{fileName:u,lineNumber:21,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`radio`,{name:`Overlays`});await s(n).not.toBeChecked(),await c.click(t.getByText(`Overlays`)),await s(n).toBeChecked()}},m=[`SelectSegment`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SegmentGroup.Root defaultValue="all">
      <SegmentGroup.Indicator />
      {options.map((option) => (
        <SegmentGroup.Item key={option.value} value={option.value}>
          <SegmentGroup.ItemText>{option.label}</SegmentGroup.ItemText>
          <SegmentGroup.ItemControl />
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      ))}
    </SegmentGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const overlaysRadio = canvas.getByRole('radio', { name: 'Overlays' });
    await expect(overlaysRadio).not.toBeChecked();
    await userEvent.click(canvas.getByText('Overlays'));
    await expect(overlaysRadio).toBeChecked();
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as SelectSegment,m as __namedExportsOrder,f as default};