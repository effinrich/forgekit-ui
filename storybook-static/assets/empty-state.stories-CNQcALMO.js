import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./inbox-D7nQNs4v.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./button-DQjEcMW5.js";import{n as u,t as d}from"./empty-state-dnZIsDl3.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),o(),c(),u(),f=s(),t(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h=`/app/applet/src/shared/ui/empty-state/empty-state.stories.tsx`,g={title:`DesignSystem/DataDisplay/EmptyState`,tags:[`autodocs`]},_={render:()=>(0,f.jsxDEV)(`div`,{className:a({maxW:`md`}),children:(0,f.jsxDEV)(d.Root,{size:`md`,children:[(0,f.jsxDEV)(d.Icon,{children:(0,f.jsxDEV)(i,{className:a({h:`5`,w:`5`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:21,columnNumber:11},void 0)},void 0,!1,{fileName:h,lineNumber:20,columnNumber:9},void 0),(0,f.jsxDEV)(d.Title,{children:`No custom themes saved`},void 0,!1,{fileName:h,lineNumber:23,columnNumber:9},void 0),(0,f.jsxDEV)(d.Description,{children:`Fork the Obsidian preset to define brand-specific accent and surface tokens.`},void 0,!1,{fileName:h,lineNumber:24,columnNumber:9},void 0),(0,f.jsxDEV)(d.Actions,{children:[(0,f.jsxDEV)(l,{variant:`solid`,size:`sm`,children:`Create Preset`},void 0,!1,{fileName:h,lineNumber:28,columnNumber:11},void 0),(0,f.jsxDEV)(l,{variant:`outline`,size:`sm`,children:`Import JSON`},void 0,!1,{fileName:h,lineNumber:31,columnNumber:11},void 0)]},void 0,!0,{fileName:h,lineNumber:27,columnNumber:9},void 0)]},void 0,!0,{fileName:h,lineNumber:19,columnNumber:7},void 0)},void 0,!1,{fileName:h,lineNumber:18,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=m(e);await p(t.getByRole(`heading`,{name:`No custom themes saved`})).toBeInTheDocument(),await p(t.getByRole(`button`,{name:`Create Preset`})).toBeInTheDocument()}},v=[`DefaultEmptySurface`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'md' })}>
      <EmptyState.Root size="md">
        <EmptyState.Icon>
          <Inbox className={css({ h: '5', w: '5' })} aria-hidden="true" />
        </EmptyState.Icon>
        <EmptyState.Title>No custom themes saved</EmptyState.Title>
        <EmptyState.Description>
          Fork the Obsidian preset to define brand-specific accent and surface tokens.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Button variant="solid" size="sm">
            Create Preset
          </Button>
          <Button variant="outline" size="sm">
            Import JSON
          </Button>
        </EmptyState.Actions>
      </EmptyState.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'No custom themes saved' })
    ).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Create Preset' })).toBeInTheDocument();
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as DefaultEmptySurface,v as __namedExportsOrder,g as default};