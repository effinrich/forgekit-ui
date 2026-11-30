import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./x-BzYe6FKF.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./popover-D1xndspm.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o(),r(),c(),u=s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m=`/app/applet/src/shared/ui/popover/popover.stories.tsx`,h={title:`DesignSystem/Overlay/Popover`,tags:[`autodocs`]},g={render:()=>(0,u.jsxDEV)(l.Root,{children:[(0,u.jsxDEV)(l.Trigger,{children:`Token Reference`},void 0,!1,{fileName:m,lineNumber:18,columnNumber:7},void 0),(0,u.jsxDEV)(l.Positioner,{children:(0,u.jsxDEV)(l.Content,{children:[(0,u.jsxDEV)(l.Title,{children:`Semantic Tokens`},void 0,!1,{fileName:m,lineNumber:21,columnNumber:11},void 0),(0,u.jsxDEV)(l.Description,{children:`Obsidian canvas #090C10 paired with emerald #10B981 interactive states.`},void 0,!1,{fileName:m,lineNumber:22,columnNumber:11},void 0),(0,u.jsxDEV)(l.CloseTrigger,{"aria-label":`Close popover`,children:(0,u.jsxDEV)(i,{className:a({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:m,lineNumber:26,columnNumber:13},void 0)},void 0,!1,{fileName:m,lineNumber:25,columnNumber:11},void 0)]},void 0,!0,{fileName:m,lineNumber:20,columnNumber:9},void 0)},void 0,!1,{fileName:m,lineNumber:19,columnNumber:7},void 0)]},void 0,!0,{fileName:m,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Token Reference`})),await d(await t.findByText(`Semantic Tokens`)).toBeVisible(),await f.click(t.getByRole(`button`,{name:`Close popover`}))}},_=[`TogglePopover`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Popover.Root>
      <Popover.Trigger>Token Reference</Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.Title>Semantic Tokens</Popover.Title>
          <Popover.Description>
            Obsidian canvas #090C10 paired with emerald #10B981 interactive states.
          </Popover.Description>
          <Popover.CloseTrigger aria-label="Close popover">
            <X className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          </Popover.CloseTrigger>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Token Reference' }));
    await expect(await canvas.findByText('Semantic Tokens')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Close popover' }));
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as TogglePopover,_ as __namedExportsOrder,h as default};