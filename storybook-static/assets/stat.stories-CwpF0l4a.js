import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./trending-up-hLvtLH_x.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./stat-UX7ie9V-.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/stat/stat.stories.tsx`,m={title:`DesignSystem/DataDisplay/Stat`,tags:[`autodocs`]},h={render:()=>(0,u.jsxDEV)(`div`,{className:a({display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:`3`,maxW:`md`}),children:[(0,u.jsxDEV)(l.Root,{children:[(0,u.jsxDEV)(l.Label,{children:`Components`},void 0,!1,{fileName:p,lineNumber:26,columnNumber:9},void 0),(0,u.jsxDEV)(l.ValueRow,{children:[(0,u.jsxDEV)(l.ValueText,{children:`70`},void 0,!1,{fileName:p,lineNumber:28,columnNumber:11},void 0),(0,u.jsxDEV)(l.Trend,{"data-trend":`up`,children:[(0,u.jsxDEV)(i,{className:a({h:`3`,w:`3`}),"aria-hidden":`true`},void 0,!1,{fileName:p,lineNumber:30,columnNumber:13},void 0),`+14`]},void 0,!0,{fileName:p,lineNumber:29,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:27,columnNumber:9},void 0),(0,u.jsxDEV)(l.HelpText,{children:`Pure Ark UI v5 + Panda v2`},void 0,!1,{fileName:p,lineNumber:34,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:25,columnNumber:7},void 0),(0,u.jsxDEV)(l.Root,{variant:`subtle`,children:[(0,u.jsxDEV)(l.Label,{children:`CSS Diagnostics`},void 0,!1,{fileName:p,lineNumber:37,columnNumber:9},void 0),(0,u.jsxDEV)(l.ValueRow,{children:[(0,u.jsxDEV)(l.ValueText,{children:`0`},void 0,!1,{fileName:p,lineNumber:39,columnNumber:11},void 0),(0,u.jsxDEV)(l.Unit,{children:`warnings`},void 0,!1,{fileName:p,lineNumber:40,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:38,columnNumber:9},void 0),(0,u.jsxDEV)(l.HelpText,{children:`Static cssgen extraction`},void 0,!1,{fileName:p,lineNumber:42,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:36,columnNumber:7},void 0)]},void 0,!0,{fileName:p,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await d(t.getByText(`Components`)).toBeInTheDocument(),await d(t.getByText(`70`)).toBeInTheDocument(),await d(t.getByText(`+14`)).toBeInTheDocument()}},g=[`MetricGridWithTrends`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '3',
        maxW: 'md',
      })}
    >
      <Stat.Root>
        <Stat.Label>Components</Stat.Label>
        <Stat.ValueRow>
          <Stat.ValueText>70</Stat.ValueText>
          <Stat.Trend data-trend="up">
            <TrendingUp className={css({ h: '3', w: '3' })} aria-hidden="true" />
            +14
          </Stat.Trend>
        </Stat.ValueRow>
        <Stat.HelpText>Pure Ark UI v5 + Panda v2</Stat.HelpText>
      </Stat.Root>
      <Stat.Root variant="subtle">
        <Stat.Label>CSS Diagnostics</Stat.Label>
        <Stat.ValueRow>
          <Stat.ValueText>0</Stat.ValueText>
          <Stat.Unit>warnings</Stat.Unit>
        </Stat.ValueRow>
        <Stat.HelpText>Static cssgen extraction</Stat.HelpText>
      </Stat.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Components')).toBeInTheDocument();
    await expect(canvas.getByText('70')).toBeInTheDocument();
    await expect(canvas.getByText('+14')).toBeInTheDocument();
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as MetricGridWithTrends,g as __namedExportsOrder,m as default};