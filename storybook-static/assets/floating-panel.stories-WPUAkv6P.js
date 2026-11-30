import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./createLucideIcon-ClTqbu1a.js";import{n as a,t as o}from"./grip-horizontal-DPf-EM-M.js";import{n as s,t as c}from"./x-BzYe6FKF.js";import{c as l,l as u,t as d}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as f,t as p}from"./floating-panel-CLz_6zRr.js";var m,h;function g(){return(g=e((()=>{r(),m=[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`m21 3-7 7`,key:`1l2asr`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M9 21H3v-6`,key:`wtvkvv`}]],h=i(`maximize-2`,m)})))()}var _,v;function y(){return(y=e((()=>{r(),_=[[`path`,{d:`m14 10 7-7`,key:`oa77jy`}],[`path`,{d:`M20 10h-6V4`,key:`mjg0md`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M4 14h6v6`,key:`rmj7iw`}]],v=i(`minimize-2`,_)})))()}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),a(),g(),y(),s(),u(),f(),b=d(),t(),{expect:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T=`/app/applet/src/shared/ui/floating-panel/floating-panel.stories.tsx`,E={title:`DesignSystem/Overlay/FloatingPanel`,tags:[`autodocs`]},D={render:()=>(0,b.jsxDEV)(p.Root,{defaultSize:{width:320,height:180},children:[(0,b.jsxDEV)(p.Trigger,{children:`Open Token Inspector`},void 0,!1,{fileName:T,lineNumber:18,columnNumber:7},void 0),(0,b.jsxDEV)(p.Positioner,{children:(0,b.jsxDEV)(p.Content,{children:[(0,b.jsxDEV)(p.Header,{children:[(0,b.jsxDEV)(p.DragTrigger,{children:[(0,b.jsxDEV)(o,{className:l({h:`3.5`,w:`3.5`,color:`fg.subtle`})},void 0,!1,{fileName:T,lineNumber:23,columnNumber:15},void 0),(0,b.jsxDEV)(p.Title,{children:`Token Inspector`},void 0,!1,{fileName:T,lineNumber:24,columnNumber:15},void 0)]},void 0,!0,{fileName:T,lineNumber:22,columnNumber:13},void 0),(0,b.jsxDEV)(p.Control,{children:[(0,b.jsxDEV)(p.StageTrigger,{stage:`minimized`,"aria-label":`Minimize panel`,children:(0,b.jsxDEV)(v,{className:l({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:T,lineNumber:28,columnNumber:17},void 0)},void 0,!1,{fileName:T,lineNumber:27,columnNumber:15},void 0),(0,b.jsxDEV)(p.StageTrigger,{stage:`maximized`,"aria-label":`Maximize panel`,children:(0,b.jsxDEV)(h,{className:l({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:T,lineNumber:31,columnNumber:17},void 0)},void 0,!1,{fileName:T,lineNumber:30,columnNumber:15},void 0),(0,b.jsxDEV)(p.CloseTrigger,{"aria-label":`Close panel`,children:(0,b.jsxDEV)(c,{className:l({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:T,lineNumber:34,columnNumber:17},void 0)},void 0,!1,{fileName:T,lineNumber:33,columnNumber:15},void 0)]},void 0,!0,{fileName:T,lineNumber:26,columnNumber:13},void 0)]},void 0,!0,{fileName:T,lineNumber:21,columnNumber:11},void 0),(0,b.jsxDEV)(p.Body,{children:`Inspect live CSS custom properties and drag this panel anywhere across the canvas.`},void 0,!1,{fileName:T,lineNumber:38,columnNumber:11},void 0),(0,b.jsxDEV)(p.ResizeTrigger,{axis:`se`},void 0,!1,{fileName:T,lineNumber:41,columnNumber:11},void 0),(0,b.jsxDEV)(p.ResizeTrigger,{axis:`e`},void 0,!1,{fileName:T,lineNumber:42,columnNumber:11},void 0),(0,b.jsxDEV)(p.ResizeTrigger,{axis:`s`},void 0,!1,{fileName:T,lineNumber:43,columnNumber:11},void 0)]},void 0,!0,{fileName:T,lineNumber:20,columnNumber:9},void 0)},void 0,!1,{fileName:T,lineNumber:19,columnNumber:7},void 0)]},void 0,!0,{fileName:T,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=w(e);await S.click(t.getByRole(`button`,{name:`Open Token Inspector`})),await C(()=>{x(t.getByText(/Inspect live CSS custom properties/i)).toBeVisible()}),await S.click(t.getByRole(`button`,{name:`Close panel`})),await C(()=>{x(t.queryByText(/Inspect live CSS custom properties/i)).not.toBeVisible()})}},O=[`DraggableInspectorPanel`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FloatingPanel.Root defaultSize={{ width: 320, height: 180 }}>
      <FloatingPanel.Trigger>Open Token Inspector</FloatingPanel.Trigger>
      <FloatingPanel.Positioner>
        <FloatingPanel.Content>
          <FloatingPanel.Header>
            <FloatingPanel.DragTrigger>
              <GripHorizontal className={css({ h: '3.5', w: '3.5', color: 'fg.subtle' })} />
              <FloatingPanel.Title>Token Inspector</FloatingPanel.Title>
            </FloatingPanel.DragTrigger>
            <FloatingPanel.Control>
              <FloatingPanel.StageTrigger stage="minimized" aria-label="Minimize panel">
                <Minimize2 className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
              </FloatingPanel.StageTrigger>
              <FloatingPanel.StageTrigger stage="maximized" aria-label="Maximize panel">
                <Maximize2 className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
              </FloatingPanel.StageTrigger>
              <FloatingPanel.CloseTrigger aria-label="Close panel">
                <X className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
              </FloatingPanel.CloseTrigger>
            </FloatingPanel.Control>
          </FloatingPanel.Header>
          <FloatingPanel.Body>
            Inspect live CSS custom properties and drag this panel anywhere across the canvas.
          </FloatingPanel.Body>
          <FloatingPanel.ResizeTrigger axis="se" />
          <FloatingPanel.ResizeTrigger axis="e" />
          <FloatingPanel.ResizeTrigger axis="s" />
        </FloatingPanel.Content>
      </FloatingPanel.Positioner>
    </FloatingPanel.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open Token Inspector' }));
    await waitFor(() => {
      expect(canvas.getByText(/Inspect live CSS custom properties/i)).toBeVisible();
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Close panel' }));
    await waitFor(() => {
      expect(canvas.queryByText(/Inspect live CSS custom properties/i)).not.toBeVisible();
    });
  },
}`,...D.parameters?.docs?.source}}}})))()}k();export{D as DraggableInspectorPanel,O as __namedExportsOrder,E as default};