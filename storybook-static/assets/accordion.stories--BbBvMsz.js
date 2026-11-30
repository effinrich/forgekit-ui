import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./chevron-down-D9LR3zZE.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./accordion-B-K0PgLo.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h=`/app/applet/src/shared/ui/accordion/accordion.stories.tsx`,g={title:`DesignSystem/Navigation/Accordion`,tags:[`autodocs`]},_={render:()=>(0,u.jsxDEV)(`div`,{className:a({display:`flex`,flexDirection:`column`,gap:`5`,maxW:`md`}),children:[(0,u.jsxDEV)(l.Root,{variant:`outline`,collapsible:!0,defaultValue:[`tokens`],children:[(0,u.jsxDEV)(l.Item,{value:`tokens`,children:[(0,u.jsxDEV)(l.ItemTrigger,{children:[(0,u.jsxDEV)(`span`,{children:`Dual-Theme Semantic Tokens`},void 0,!1,{fileName:h,lineNumber:21,columnNumber:13},void 0),(0,u.jsxDEV)(l.ItemIndicator,{children:(0,u.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:23,columnNumber:15},void 0)},void 0,!1,{fileName:h,lineNumber:22,columnNumber:13},void 0)]},void 0,!0,{fileName:h,lineNumber:20,columnNumber:11},void 0),(0,u.jsxDEV)(l.ItemContent,{children:`Obsidian dark and Alabaster high-contrast light values resolve via CSS variables.`},void 0,!1,{fileName:h,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:h,lineNumber:19,columnNumber:9},void 0),(0,u.jsxDEV)(l.Item,{value:`styles`,children:[(0,u.jsxDEV)(l.ItemTrigger,{children:[(0,u.jsxDEV)(`span`,{children:`Zero Inline Styles`},void 0,!1,{fileName:h,lineNumber:32,columnNumber:13},void 0),(0,u.jsxDEV)(l.ItemIndicator,{children:(0,u.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:34,columnNumber:15},void 0)},void 0,!1,{fileName:h,lineNumber:33,columnNumber:13},void 0)]},void 0,!0,{fileName:h,lineNumber:31,columnNumber:11},void 0),(0,u.jsxDEV)(l.ItemContent,{children:`Blocked at both compile time and Oxlint lint time.`},void 0,!1,{fileName:h,lineNumber:37,columnNumber:11},void 0)]},void 0,!0,{fileName:h,lineNumber:30,columnNumber:9},void 0)]},void 0,!0,{fileName:h,lineNumber:18,columnNumber:7},void 0),(0,u.jsxDEV)(l.Root,{variant:`subtle`,size:`sm`,collapsible:!0,children:(0,u.jsxDEV)(l.Item,{value:`subtle-1`,children:[(0,u.jsxDEV)(l.ItemTrigger,{children:[(0,u.jsxDEV)(`span`,{children:`Subtle Card-Separated Variant`},void 0,!1,{fileName:h,lineNumber:46,columnNumber:13},void 0),(0,u.jsxDEV)(l.ItemIndicator,{children:(0,u.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:48,columnNumber:15},void 0)},void 0,!1,{fileName:h,lineNumber:47,columnNumber:13},void 0)]},void 0,!0,{fileName:h,lineNumber:45,columnNumber:11},void 0),(0,u.jsxDEV)(l.ItemContent,{children:`Each item renders with its own rounded subtle surface.`},void 0,!1,{fileName:h,lineNumber:51,columnNumber:11},void 0)]},void 0,!0,{fileName:h,lineNumber:44,columnNumber:9},void 0)},void 0,!1,{fileName:h,lineNumber:43,columnNumber:7},void 0)]},void 0,!0,{fileName:h,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=m(e),n=t.getByRole(`button`,{name:`Zero Inline Styles`});await f.click(n),await p(()=>{d(n).toHaveAttribute(`aria-expanded`,`true`),d(t.getByText(`Blocked at both compile time and Oxlint lint time.`)).toBeVisible()})}},v=[`VariantsAndAnimatedDisclosure`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '5', maxW: 'md' })}>
      <Accordion.Root variant="outline" collapsible defaultValue={['tokens']}>
        <Accordion.Item value="tokens">
          <Accordion.ItemTrigger>
            <span>Dual-Theme Semantic Tokens</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Obsidian dark and Alabaster high-contrast light values resolve via CSS variables.
          </Accordion.ItemContent>
        </Accordion.Item>
        <Accordion.Item value="styles">
          <Accordion.ItemTrigger>
            <span>Zero Inline Styles</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Blocked at both compile time and Oxlint lint time.
          </Accordion.ItemContent>
        </Accordion.Item>
      </Accordion.Root>

      <Accordion.Root variant="subtle" size="sm" collapsible>
        <Accordion.Item value="subtle-1">
          <Accordion.ItemTrigger>
            <span>Subtle Card-Separated Variant</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Each item renders with its own rounded subtle surface.
          </Accordion.ItemContent>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const secondTrigger = canvas.getByRole('button', { name: 'Zero Inline Styles' });
    await userEvent.click(secondTrigger);
    await waitFor(() => {
      expect(secondTrigger).toHaveAttribute('aria-expanded', 'true');
      expect(canvas.getByText('Blocked at both compile time and Oxlint lint time.')).toBeVisible();
    });
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as VariantsAndAnimatedDisclosure,v as __namedExportsOrder,g as default};