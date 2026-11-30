import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{a as r,i,n as a,o,r as s,t as c}from"./volume-x-BSE4J2NH.js";import{c as l,l as u,t as d}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as f,t as p}from"./toggle-n1oiZw7U.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),o(),i(),a(),u(),f(),m=d(),t(),{expect:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y=`/app/applet/src/shared/ui/toggle/toggle.stories.tsx`,b={title:`DesignSystem/Primitives/Toggle`,tags:[`autodocs`]},x={render:()=>(0,m.jsxDEV)(`div`,{className:l({display:`flex`,alignItems:`center`,gap:`3`}),children:[(0,m.jsxDEV)(p.Root,{variant:`outline`,"aria-label":`Mute notifications`,children:[(0,m.jsxDEV)(p.Indicator,{fallback:(0,m.jsxDEV)(s,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:20,columnNumber:21},void 0),children:(0,m.jsxDEV)(c,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:22,columnNumber:11},void 0)},void 0,!1,{fileName:y,lineNumber:19,columnNumber:9},void 0),(0,m.jsxDEV)(`span`,{children:`Mute`},void 0,!1,{fileName:y,lineNumber:24,columnNumber:9},void 0)]},void 0,!0,{fileName:y,lineNumber:18,columnNumber:7},void 0),(0,m.jsxDEV)(p.Root,{variant:`subtle`,defaultPressed:!0,"aria-label":`Bookmark preset`,children:[(0,m.jsxDEV)(r,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:27,columnNumber:9},void 0),(0,m.jsxDEV)(`span`,{children:`Pinned`},void 0,!1,{fileName:y,lineNumber:28,columnNumber:9},void 0)]},void 0,!0,{fileName:y,lineNumber:26,columnNumber:7},void 0)]},void 0,!0,{fileName:y,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=v(e).getByRole(`button`,{name:`Mute notifications`});await h(t).toHaveAttribute(`aria-pressed`,`false`),await g.click(t),await _(()=>{h(t).toHaveAttribute(`aria-pressed`,`true`)})}},S=[`StatefulToggleButton`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', alignItems: 'center', gap: '3' })}>
      <Toggle.Root variant="outline" aria-label="Mute notifications">
        <Toggle.Indicator
          fallback={<Volume2 className={css({ h: '4', w: '4' })} aria-hidden="true" />}
        >
          <VolumeX className={css({ h: '4', w: '4' })} aria-hidden="true" />
        </Toggle.Indicator>
        <span>Mute</span>
      </Toggle.Root>
      <Toggle.Root variant="subtle" defaultPressed aria-label="Bookmark preset">
        <Bookmark className={css({ h: '4', w: '4' })} aria-hidden="true" />
        <span>Pinned</span>
      </Toggle.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const muteBtn = canvas.getByRole('button', { name: 'Mute notifications' });
    await expect(muteBtn).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(muteBtn);
    await waitFor(() => {
      expect(muteBtn).toHaveAttribute('aria-pressed', 'true');
    });
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as StatefulToggleButton,S as __namedExportsOrder,b as default};