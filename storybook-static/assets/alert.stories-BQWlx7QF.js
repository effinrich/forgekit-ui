import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./createLucideIcon-ClTqbu1a.js";import{n as a,t as o}from"./circle-check-BPS11a8-.js";import{c as s,l as c,t as l}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as u,t as d}from"./alert-Bp_bJZlU.js";var f,p;function m(){return(m=e((()=>{r(),f=[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],p=i(`triangle-alert`,f)})))()}var h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),c(),a(),m(),u(),h=l(),t(),{expect:g,within:_}=__STORYBOOK_MODULE_TEST__,v=`/app/applet/src/shared/ui/alert/alert.stories.tsx`,y={title:`DesignSystem/Overlay/Alert`,tags:[`autodocs`]},b={render:()=>(0,h.jsxDEV)(`div`,{className:s({display:`flex`,flexDirection:`column`,gap:`3`,maxW:`md`}),children:[(0,h.jsxDEV)(d.Root,{tone:`success`,role:`alert`,children:[(0,h.jsxDEV)(d.Icon,{children:(0,h.jsxDEV)(o,{className:s({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:20,columnNumber:11},void 0)},void 0,!1,{fileName:v,lineNumber:19,columnNumber:9},void 0),(0,h.jsxDEV)(d.Content,{children:[(0,h.jsxDEV)(d.Title,{children:`Zero inline styles`},void 0,!1,{fileName:v,lineNumber:23,columnNumber:11},void 0),(0,h.jsxDEV)(d.Description,{children:`All 42 primitives enforce Omit<P, 'style'>.`},void 0,!1,{fileName:v,lineNumber:24,columnNumber:11},void 0)]},void 0,!0,{fileName:v,lineNumber:22,columnNumber:9},void 0)]},void 0,!0,{fileName:v,lineNumber:18,columnNumber:7},void 0),(0,h.jsxDEV)(d.Root,{tone:`warning`,children:[(0,h.jsxDEV)(d.Icon,{children:(0,h.jsxDEV)(p,{className:s({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:31,columnNumber:11},void 0)},void 0,!1,{fileName:v,lineNumber:30,columnNumber:9},void 0),(0,h.jsxDEV)(d.Content,{children:[(0,h.jsxDEV)(d.Title,{children:`Preflight disabled`},void 0,!1,{fileName:v,lineNumber:34,columnNumber:11},void 0),(0,h.jsxDEV)(d.Description,{children:`Panda runs with preflight: false alongside Tailwind v4.`},void 0,!1,{fileName:v,lineNumber:35,columnNumber:11},void 0)]},void 0,!0,{fileName:v,lineNumber:33,columnNumber:9},void 0)]},void 0,!0,{fileName:v,lineNumber:29,columnNumber:7},void 0)]},void 0,!0,{fileName:v,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=_(e);await g(t.getByRole(`alert`)).toHaveTextContent(`Zero inline styles`),await g(t.getByText(`Preflight disabled`)).toBeVisible()}},x=[`Tones`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '3', maxW: 'md' })}>
      <Alert.Root tone="success" role="alert">
        <Alert.Icon>
          <CheckCircle2 className={css({ h: '4', w: '4' })} aria-hidden="true" />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>Zero inline styles</Alert.Title>
          <Alert.Description>
            All 42 primitives enforce Omit&lt;P, &apos;style&apos;&gt;.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
      <Alert.Root tone="warning">
        <Alert.Icon>
          <TriangleAlert className={css({ h: '4', w: '4' })} aria-hidden="true" />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>Preflight disabled</Alert.Title>
          <Alert.Description>
            Panda runs with preflight: false alongside Tailwind v4.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('alert')).toHaveTextContent('Zero inline styles');
    await expect(canvas.getByText('Preflight disabled')).toBeVisible();
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as Tones,x as __namedExportsOrder,y as default};