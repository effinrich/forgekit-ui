import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{m as r}from"./iframe-uPToTgfX.js";import{i,n as a,r as o,t as s}from"./sun-sT3lJHwC.js";import{c,l,t as u}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as d,t as f}from"./button-DQjEcMW5.js";import{n as p,t as m}from"./swap-CV399YMn.js";function h(){let[e,t]=(0,g.useState)(!1);return(0,_.jsxDEV)(f,{variant:`outline`,size:`sm`,onClick:()=>t(e=>!e),"aria-pressed":e,children:[(0,_.jsxDEV)(m.Root,{swap:e,children:[(0,_.jsxDEV)(m.Indicator,{type:`on`,children:(0,_.jsxDEV)(s,{className:c({h:`4`,w:`4`,color:`status.amber.fg`}),"aria-hidden":`true`},void 0,!1,{fileName:S,lineNumber:29,columnNumber:11},this)},void 0,!1,{fileName:S,lineNumber:28,columnNumber:9},this),(0,_.jsxDEV)(m.Indicator,{type:`off`,children:(0,_.jsxDEV)(o,{className:c({h:`4`,w:`4`,color:`accent.hover`}),"aria-hidden":`true`},void 0,!1,{fileName:S,lineNumber:32,columnNumber:11},this)},void 0,!1,{fileName:S,lineNumber:31,columnNumber:9},this)]},void 0,!0,{fileName:S,lineNumber:27,columnNumber:7},this),(0,_.jsxDEV)(`span`,{children:e?`Alabaster Light`:`Obsidian Dark`},void 0,!1,{fileName:S,lineNumber:35,columnNumber:7},this)]},void 0,!0,{fileName:S,lineNumber:21,columnNumber:5},this)}var g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),g=r(),i(),a(),l(),d(),p(),_=u(),t(),{expect:v,userEvent:y,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,S=`/app/applet/src/shared/ui/swap/swap.stories.tsx`,C={title:`DesignSystem/Primitives/Swap`,tags:[`autodocs`]},w={render:()=>(0,_.jsxDEV)(h,{},void 0,!1,{fileName:S,lineNumber:41,columnNumber:17},void 0),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`button`,{name:`Obsidian Dark`});await y.click(n),await b(()=>{v(t.getByRole(`button`,{name:`Alabaster Light`})).toHaveAttribute(`aria-pressed`,`true`)})}},T=[`AnimatedIconSwap`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <ThemeIconSwapDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole('button', { name: 'Obsidian Dark' });
    await userEvent.click(btn);
    await waitFor(() => {
      expect(canvas.getByRole('button', { name: 'Alabaster Light' })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });
  },
}`,...w.parameters?.docs?.source}}}})))()}E();export{w as AnimatedIconSwap,T as __namedExportsOrder,C as default};