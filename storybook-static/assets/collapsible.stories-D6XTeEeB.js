import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./chevron-down-D9LR3zZE.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./collapsible-B_bPZj5f.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h=`/app/applet/src/shared/ui/collapsible/collapsible.stories.tsx`,g={title:`DesignSystem/Navigation/Collapsible`,tags:[`autodocs`]},_={render:()=>(0,u.jsxDEV)(`div`,{className:a({maxW:`md`}),children:(0,u.jsxDEV)(l.Root,{children:[(0,u.jsxDEV)(l.Trigger,{children:[(0,u.jsxDEV)(`span`,{children:`Static CSS Extraction Details`},void 0,!1,{fileName:h,lineNumber:20,columnNumber:11},void 0),(0,u.jsxDEV)(l.Indicator,{children:(0,u.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:22,columnNumber:13},void 0)},void 0,!1,{fileName:h,lineNumber:21,columnNumber:11},void 0)]},void 0,!0,{fileName:h,lineNumber:19,columnNumber:9},void 0),(0,u.jsxDEV)(l.Content,{children:`Panda CSS v2 scans recipes at build time and emits atomic CSS layers with zero runtime injection.`},void 0,!1,{fileName:h,lineNumber:25,columnNumber:9},void 0)]},void 0,!0,{fileName:h,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:h,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=m(e),n=t.getByRole(`button`,{name:`Static CSS Extraction Details`});await d(n).toHaveAttribute(`aria-expanded`,`false`),await f.click(n),await p(()=>{d(n).toHaveAttribute(`aria-expanded`,`true`),d(t.getByText(/Panda CSS v2 scans recipes at build time/i)).toBeVisible()})}},v=[`ToggleDisclosurePanel`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'md' })}>
      <Collapsible.Root>
        <Collapsible.Trigger>
          <span>Static CSS Extraction Details</span>
          <Collapsible.Indicator>
            <ChevronDown className={css({ h: '4', w: '4' })} aria-hidden="true" />
          </Collapsible.Indicator>
        </Collapsible.Trigger>
        <Collapsible.Content>
          Panda CSS v2 scans recipes at build time and emits atomic CSS layers with zero runtime
          injection.
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Static CSS Extraction Details' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await waitFor(() => {
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(canvas.getByText(/Panda CSS v2 scans recipes at build time/i)).toBeVisible();
    });
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ToggleDisclosurePanel,v as __namedExportsOrder,g as default};