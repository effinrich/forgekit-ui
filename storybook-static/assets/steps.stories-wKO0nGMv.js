import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./steps-CwTrZoBB.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f=`/app/applet/src/shared/ui/steps/steps.stories.tsx`,p=[{title:`Tokens`,description:`Define obsidian & emerald semantic tokens.`},{title:`Recipes`,description:`Author 42 Ark UI + Panda CSS v2 slot recipes.`},{title:`Verify`,description:`Pass Oxlint, TypeScript, and Storybook tests.`}],m={title:`DesignSystem/Navigation/Steps`,tags:[`autodocs`]},h={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`lg`}),children:(0,c.jsxDEV)(s.Root,{count:p.length,children:[(0,c.jsxDEV)(s.List,{children:p.map((e,t)=>(0,c.jsxDEV)(s.Item,{index:t,children:[(0,c.jsxDEV)(s.Trigger,{children:[(0,c.jsxDEV)(s.Indicator,{children:t+1},void 0,!1,{fileName:f,lineNumber:28,columnNumber:17},void 0),(0,c.jsxDEV)(`span`,{children:e.title},void 0,!1,{fileName:f,lineNumber:29,columnNumber:17},void 0)]},void 0,!0,{fileName:f,lineNumber:27,columnNumber:15},void 0),t<p.length-1?(0,c.jsxDEV)(s.Separator,{},void 0,!1,{fileName:f,lineNumber:31,columnNumber:44},void 0):null]},e.title,!0,{fileName:f,lineNumber:26,columnNumber:13},void 0))},void 0,!1,{fileName:f,lineNumber:24,columnNumber:9},void 0),p.map((e,t)=>(0,c.jsxDEV)(s.Content,{index:t,children:e.description},e.title,!1,{fileName:f,lineNumber:36,columnNumber:11},void 0)),(0,c.jsxDEV)(s.CompletedContent,{children:`Migration verification complete.`},void 0,!1,{fileName:f,lineNumber:40,columnNumber:9},void 0),(0,c.jsxDEV)(`div`,{className:r({display:`flex`,alignItems:`center`,gap:`2`}),children:[(0,c.jsxDEV)(s.PrevTrigger,{children:`Back`},void 0,!1,{fileName:f,lineNumber:42,columnNumber:11},void 0),(0,c.jsxDEV)(s.NextTrigger,{children:`Next`},void 0,!1,{fileName:f,lineNumber:43,columnNumber:11},void 0)]},void 0,!0,{fileName:f,lineNumber:41,columnNumber:9},void 0)]},void 0,!0,{fileName:f,lineNumber:23,columnNumber:7},void 0)},void 0,!1,{fileName:f,lineNumber:22,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=d(e);await l(t.getByText(`Define obsidian & emerald semantic tokens.`)).toBeVisible(),await u.click(t.getByRole(`button`,{name:`Next`})),await l(t.getByText(`Author 42 Ark UI + Panda CSS v2 slot recipes.`)).toBeVisible()}},g=[`AdvanceSteps`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'lg' })}>
      <Steps.Root count={phases.length}>
        <Steps.List>
          {phases.map((phase, index) => (
            <Steps.Item key={phase.title} index={index}>
              <Steps.Trigger>
                <Steps.Indicator>{index + 1}</Steps.Indicator>
                <span>{phase.title}</span>
              </Steps.Trigger>
              {index < phases.length - 1 ? <Steps.Separator /> : null}
            </Steps.Item>
          ))}
        </Steps.List>
        {phases.map((phase, index) => (
          <Steps.Content key={phase.title} index={index}>
            {phase.description}
          </Steps.Content>
        ))}
        <Steps.CompletedContent>Migration verification complete.</Steps.CompletedContent>
        <div className={css({ display: 'flex', alignItems: 'center', gap: '2' })}>
          <Steps.PrevTrigger>Back</Steps.PrevTrigger>
          <Steps.NextTrigger>Next</Steps.NextTrigger>
        </div>
      </Steps.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Define obsidian & emerald semantic tokens.')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await expect(canvas.getByText('Author 42 Ark UI + Panda CSS v2 slot recipes.')).toBeVisible();
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AdvanceSteps,g as __namedExportsOrder,m as default};