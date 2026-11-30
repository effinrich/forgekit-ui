import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{i as r,n as i,r as a,t as o}from"./eye-CeOtpahH.js";import{c as s,l as c,t as l}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as u,t as d}from"./password-input-D1XA7PR7.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),r(),c(),u(),f=l(),t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`/app/applet/src/shared/ui/password-input/password-input.stories.tsx`,v={title:`DesignSystem/Form/PasswordInput`,tags:[`autodocs`]},y={render:()=>(0,f.jsxDEV)(`div`,{className:s({maxW:`xs`}),children:(0,f.jsxDEV)(d.Root,{children:[(0,f.jsxDEV)(d.Label,{children:`Publish Token`},void 0,!1,{fileName:_,lineNumber:19,columnNumber:9},void 0),(0,f.jsxDEV)(d.Control,{children:[(0,f.jsxDEV)(d.Input,{defaultValue:`npm_obsidian_v2`},void 0,!1,{fileName:_,lineNumber:21,columnNumber:11},void 0),(0,f.jsxDEV)(d.VisibilityTrigger,{"aria-label":`Toggle password visibility`,children:(0,f.jsxDEV)(d.Indicator,{fallback:(0,f.jsxDEV)(a,{className:s({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:24,columnNumber:25},void 0),children:(0,f.jsxDEV)(o,{className:s({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:26,columnNumber:15},void 0)},void 0,!1,{fileName:_,lineNumber:23,columnNumber:13},void 0)},void 0,!1,{fileName:_,lineNumber:22,columnNumber:11},void 0)]},void 0,!0,{fileName:_,lineNumber:20,columnNumber:9},void 0)]},void 0,!0,{fileName:_,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:_,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=g(e),n=t.getByLabelText(`Publish Token`);await p(n).toHaveAttribute(`type`,`password`),await m.click(t.getByRole(`button`,{name:`Toggle password visibility`})),await h(()=>{p(n).toHaveAttribute(`type`,`text`)})}},b=[`TogglePasswordVisibility`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <PasswordInput.Root>
        <PasswordInput.Label>Publish Token</PasswordInput.Label>
        <PasswordInput.Control>
          <PasswordInput.Input defaultValue="npm_obsidian_v2" />
          <PasswordInput.VisibilityTrigger aria-label="Toggle password visibility">
            <PasswordInput.Indicator
              fallback={<EyeOff className={css({ h: '4', w: '4' })} aria-hidden="true" />}
            >
              <Eye className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </PasswordInput.Indicator>
          </PasswordInput.VisibilityTrigger>
        </PasswordInput.Control>
      </PasswordInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Publish Token');
    await expect(input).toHaveAttribute('type', 'password');
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle password visibility' }));
    await waitFor(() => {
      expect(input).toHaveAttribute('type', 'text');
    });
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as TogglePasswordVisibility,b as __namedExportsOrder,v as default};