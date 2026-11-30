import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./plus-D-Fx73he.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./icon-button-DAjkgrxH.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o(),r(),c(),u=s(),t(),{expect:d,fn:f,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h=`/app/applet/src/shared/ui/icon-button/icon-button.stories.tsx`,g={title:`DesignSystem/Primitives/IconButton`,component:l,tags:[`autodocs`],args:{"aria-label":`Add component recipe`,onClick:f(),children:(0,u.jsxDEV)(i,{className:a({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:14,columnNumber:15},void 0)}},_={play:async({canvasElement:e,args:t})=>{let n=m(e).getByRole(`button`,{name:`Add component recipe`});await d(n.getAttribute(`style`)).toBeNull(),await p.click(n),await d(t.onClick).toHaveBeenCalledTimes(1)}},v=[`ClickAccessibleIconButton`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole('button', { name: 'Add component recipe' });
    await expect(btn.getAttribute('style')).toBeNull();
    await userEvent.click(btn);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ClickAccessibleIconButton,v as __namedExportsOrder,g as default};