import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./progress-C__Ogb82.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/progress/progress.stories.tsx`,f={title:`DesignSystem/DataDisplay/Progress`,tags:[`autodocs`]},p={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`sm`}),children:(0,c.jsxDEV)(s.Root,{value:84,min:0,max:100,children:[(0,c.jsxDEV)(`div`,{className:r({display:`flex`,alignItems:`center`,justifyContent:`space-between`}),children:[(0,c.jsxDEV)(s.Label,{children:`Recipe Coverage`},void 0,!1,{fileName:d,lineNumber:25,columnNumber:11},void 0),(0,c.jsxDEV)(s.ValueText,{},void 0,!1,{fileName:d,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:d,lineNumber:18,columnNumber:9},void 0),(0,c.jsxDEV)(s.Track,{children:(0,c.jsxDEV)(s.Range,{},void 0,!1,{fileName:d,lineNumber:29,columnNumber:11},void 0)},void 0,!1,{fileName:d,lineNumber:28,columnNumber:9},void 0)]},void 0,!0,{fileName:d,lineNumber:17,columnNumber:7},void 0)},void 0,!1,{fileName:d,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e).getByRole(`progressbar`);await l(t).toHaveAttribute(`aria-valuenow`,`84`)}},m=[`DeterminateProgress`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <Progress.Root value={84} min={0} max={100}>
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          })}
        >
          <Progress.Label>Recipe Coverage</Progress.Label>
          <Progress.ValueText />
        </div>
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole('progressbar');
    await expect(bar).toHaveAttribute('aria-valuenow', '84');
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as DeterminateProgress,m as __namedExportsOrder,f as default};