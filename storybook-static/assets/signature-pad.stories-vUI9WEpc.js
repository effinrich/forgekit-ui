import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./rotate-ccw-C8Q491Tr.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./signature-pad-BcpvPwks.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/signature-pad/signature-pad.stories.tsx`,m={title:`DesignSystem/Form/SignaturePad`,tags:[`autodocs`]},h={render:()=>(0,u.jsxDEV)(`div`,{className:a({maxW:`sm`}),children:(0,u.jsxDEV)(l.Root,{children:[(0,u.jsxDEV)(l.Label,{children:`Design Sign-Off`},void 0,!1,{fileName:p,lineNumber:19,columnNumber:9},void 0),(0,u.jsxDEV)(l.Control,{children:[(0,u.jsxDEV)(l.Segment,{},void 0,!1,{fileName:p,lineNumber:21,columnNumber:11},void 0),(0,u.jsxDEV)(l.ClearTrigger,{"aria-label":`Clear signature`,children:[(0,u.jsxDEV)(i,{className:a({h:`3`,w:`3`}),"aria-hidden":`true`},void 0,!1,{fileName:p,lineNumber:23,columnNumber:13},void 0),(0,u.jsxDEV)(`span`,{children:`Clear`},void 0,!1,{fileName:p,lineNumber:24,columnNumber:13},void 0)]},void 0,!0,{fileName:p,lineNumber:22,columnNumber:11},void 0),(0,u.jsxDEV)(l.Guide,{},void 0,!1,{fileName:p,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:20,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:p,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await d(t.getByText(`Design Sign-Off`)).toBeInTheDocument(),await d(t.getByRole(`application`,{name:`signature pad`})).toBeInTheDocument()}},g=[`VectorApprovalSignature`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <SignaturePad.Root>
        <SignaturePad.Label>Design Sign-Off</SignaturePad.Label>
        <SignaturePad.Control>
          <SignaturePad.Segment />
          <SignaturePad.ClearTrigger aria-label="Clear signature">
            <RotateCcw className={css({ h: '3', w: '3' })} aria-hidden="true" />
            <span>Clear</span>
          </SignaturePad.ClearTrigger>
          <SignaturePad.Guide />
        </SignaturePad.Control>
      </SignaturePad.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Design Sign-Off')).toBeInTheDocument();
    await expect(canvas.getByRole('application', { name: 'signature pad' })).toBeInTheDocument();
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as VectorApprovalSignature,g as __namedExportsOrder,m as default};