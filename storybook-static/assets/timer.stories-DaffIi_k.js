import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{i as r,n as i,r as a,t as o}from"./play-DABMgdCF.js";import{n as s,t as c}from"./rotate-ccw-C8Q491Tr.js";import{c as l,l as u,t as d}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as f,t as p}from"./timer-CET1ctSm.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),r(),i(),s(),u(),f(),m=d(),t(),{expect:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y=`/app/applet/src/shared/ui/timer/timer.stories.tsx`,b={title:`DesignSystem/DataDisplay/Timer`,tags:[`autodocs`]},x={render:()=>(0,m.jsxDEV)(p.Root,{countdown:!0,startMs:9e4,children:[(0,m.jsxDEV)(p.Area,{children:[(0,m.jsxDEV)(p.Item,{type:`minutes`},void 0,!1,{fileName:y,lineNumber:19,columnNumber:9},void 0),(0,m.jsxDEV)(p.Separator,{children:`:`},void 0,!1,{fileName:y,lineNumber:20,columnNumber:9},void 0),(0,m.jsxDEV)(p.Item,{type:`seconds`},void 0,!1,{fileName:y,lineNumber:21,columnNumber:9},void 0)]},void 0,!0,{fileName:y,lineNumber:18,columnNumber:7},void 0),(0,m.jsxDEV)(p.Control,{children:[(0,m.jsxDEV)(p.ActionTrigger,{action:`start`,children:[(0,m.jsxDEV)(o,{className:l({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:25,columnNumber:11},void 0),(0,m.jsxDEV)(`span`,{children:`Start`},void 0,!1,{fileName:y,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:y,lineNumber:24,columnNumber:9},void 0),(0,m.jsxDEV)(p.ActionTrigger,{action:`pause`,children:[(0,m.jsxDEV)(a,{className:l({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:29,columnNumber:11},void 0),(0,m.jsxDEV)(`span`,{children:`Pause`},void 0,!1,{fileName:y,lineNumber:30,columnNumber:11},void 0)]},void 0,!0,{fileName:y,lineNumber:28,columnNumber:9},void 0),(0,m.jsxDEV)(p.ActionTrigger,{action:`resume`,children:[(0,m.jsxDEV)(o,{className:l({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:33,columnNumber:11},void 0),(0,m.jsxDEV)(`span`,{children:`Resume`},void 0,!1,{fileName:y,lineNumber:34,columnNumber:11},void 0)]},void 0,!0,{fileName:y,lineNumber:32,columnNumber:9},void 0),(0,m.jsxDEV)(p.ActionTrigger,{action:`reset`,children:[(0,m.jsxDEV)(c,{className:l({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:y,lineNumber:37,columnNumber:11},void 0),(0,m.jsxDEV)(`span`,{children:`Reset`},void 0,!1,{fileName:y,lineNumber:38,columnNumber:11},void 0)]},void 0,!0,{fileName:y,lineNumber:36,columnNumber:9},void 0)]},void 0,!0,{fileName:y,lineNumber:23,columnNumber:7},void 0)]},void 0,!0,{fileName:y,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=v(e);await h(t.getByText(`01`)).toBeInTheDocument(),await h(t.getByText(`30`)).toBeInTheDocument(),await g.click(t.getByRole(`button`,{name:`Start`})),await _(()=>{h(t.getByRole(`button`,{name:`Pause`})).toBeVisible()}),await g.click(t.getByRole(`button`,{name:`Pause`}))}},S=[`DeploymentCountdownTimer`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Timer.Root countdown startMs={90 * 1000}>
      <Timer.Area>
        <Timer.Item type="minutes" />
        <Timer.Separator>:</Timer.Separator>
        <Timer.Item type="seconds" />
      </Timer.Area>
      <Timer.Control>
        <Timer.ActionTrigger action="start">
          <Play className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          <span>Start</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="pause">
          <Pause className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          <span>Pause</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="resume">
          <Play className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          <span>Resume</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="reset">
          <RotateCcw className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          <span>Reset</span>
        </Timer.ActionTrigger>
      </Timer.Control>
    </Timer.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('01')).toBeInTheDocument();
    await expect(canvas.getByText('30')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }));
    await waitFor(() => {
      expect(canvas.getByRole('button', { name: 'Pause' })).toBeVisible();
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }));
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as DeploymentCountdownTimer,S as __namedExportsOrder,b as default};