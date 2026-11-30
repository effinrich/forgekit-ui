import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./skeleton-ZVWahB6h.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o(),c=a(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=`/app/applet/src/shared/ui/skeleton/skeleton.stories.tsx`,d={title:`DesignSystem/DataDisplay/Skeleton`,tags:[`autodocs`]},f={render:()=>(0,c.jsxDEV)(`div`,{className:r({display:`flex`,flexDirection:`column`,gap:`2`,maxW:`xs`}),children:[(0,c.jsxDEV)(s,{height:`md`,width:`half`},void 0,!1,{fileName:u,lineNumber:17,columnNumber:7},void 0),(0,c.jsxDEV)(s,{height:`sm`,width:`full`},void 0,!1,{fileName:u,lineNumber:18,columnNumber:7},void 0),(0,c.jsxDEV)(s,{height:`sm`,width:`quarter`},void 0,!1,{fileName:u,lineNumber:19,columnNumber:7},void 0)]},void 0,!0,{fileName:u,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[aria-hidden="true"]`);await l(t.length).toBe(3)}},p=[`PlaceholderStack`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '2', maxW: 'xs' })}>
      <Skeleton height="md" width="half" />
      <Skeleton height="sm" width="full" />
      <Skeleton height="sm" width="quarter" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const hiddenNodes = canvasElement.querySelectorAll('[aria-hidden="true"]');
    await expect(hiddenNodes.length).toBe(3);
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as PlaceholderStack,p as __namedExportsOrder,d as default};