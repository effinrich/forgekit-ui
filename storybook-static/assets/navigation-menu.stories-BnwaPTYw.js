import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./chevron-down-D9LR3zZE.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./navigation-menu-B04hX9iU.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h=`/app/applet/src/shared/ui/navigation-menu/navigation-menu.stories.tsx`,g={title:`DesignSystem/Navigation/NavigationMenu`,tags:[`autodocs`]},_={render:()=>(0,u.jsxDEV)(l.Root,{children:(0,u.jsxDEV)(l.List,{children:[(0,u.jsxDEV)(l.Item,{value:`components`,children:[(0,u.jsxDEV)(l.Trigger,{children:[(0,u.jsxDEV)(`span`,{children:`Components`},void 0,!1,{fileName:h,lineNumber:21,columnNumber:13},void 0),(0,u.jsxDEV)(i,{className:a({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:22,columnNumber:13},void 0)]},void 0,!0,{fileName:h,lineNumber:20,columnNumber:11},void 0),(0,u.jsxDEV)(l.Content,{children:[(0,u.jsxDEV)(l.Link,{href:`#forms`,children:`Form Controls`},void 0,!1,{fileName:h,lineNumber:25,columnNumber:13},void 0),(0,u.jsxDEV)(l.Link,{href:`#overlays`,children:`Overlays & Dialogs`},void 0,!1,{fileName:h,lineNumber:26,columnNumber:13},void 0)]},void 0,!0,{fileName:h,lineNumber:24,columnNumber:11},void 0)]},void 0,!0,{fileName:h,lineNumber:19,columnNumber:9},void 0),(0,u.jsxDEV)(l.Item,{value:`tokens`,children:(0,u.jsxDEV)(l.Link,{href:`#tokens`,children:`Tokens`},void 0,!1,{fileName:h,lineNumber:30,columnNumber:11},void 0)},void 0,!1,{fileName:h,lineNumber:29,columnNumber:9},void 0)]},void 0,!0,{fileName:h,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:h,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=m(e),n=t.getByRole(`button`,{name:`Components`});await f.click(n),await p(()=>{d(t.getByRole(`link`,{name:`Form Controls`})).toBeVisible()})}},v=[`OpenDropdownNavSection`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item value="components">
          <NavigationMenu.Trigger>
            <span>Components</span>
            <ChevronDown className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#forms">Form Controls</NavigationMenu.Link>
            <NavigationMenu.Link href="#overlays">Overlays &amp; Dialogs</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="tokens">
          <NavigationMenu.Link href="#tokens">Tokens</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Components' });
    await userEvent.click(trigger);
    await waitFor(() => {
      expect(canvas.getByRole('link', { name: 'Form Controls' })).toBeVisible();
    });
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as OpenDropdownNavSection,v as __namedExportsOrder,g as default};