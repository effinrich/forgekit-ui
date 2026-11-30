import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./image-cropper-CSDYK_kE.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/image-cropper/image-cropper.stories.tsx`,f={title:`DesignSystem/Form/ImageCropper`,tags:[`autodocs`]},p=`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20640%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23090C10%22%2F%3E%3Cstop%20offset%3D%2250%25%22%20stop-color%3D%22%23047857%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2310B981%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22640%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%22180%22%20r%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%23F0F6FC%22%20stroke-opacity%3D%220.35%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E`,m={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`md`}),children:(0,c.jsxDEV)(s.Root,{defaultZoom:1,children:(0,c.jsxDEV)(s.Viewport,{children:[(0,c.jsxDEV)(s.Image,{src:p,alt:`Obsidian gradient asset`},void 0,!1,{fileName:d,lineNumber:25,columnNumber:11},void 0),(0,c.jsxDEV)(s.Selection,{children:[(0,c.jsxDEV)(s.Grid,{axis:`horizontal`},void 0,!1,{fileName:d,lineNumber:27,columnNumber:13},void 0),(0,c.jsxDEV)(s.Grid,{axis:`vertical`},void 0,!1,{fileName:d,lineNumber:28,columnNumber:13},void 0),s.handles.map(e=>(0,c.jsxDEV)(s.Handle,{position:e},e,!1,{fileName:d,lineNumber:30,columnNumber:15},void 0))]},void 0,!0,{fileName:d,lineNumber:26,columnNumber:11},void 0)]},void 0,!0,{fileName:d,lineNumber:24,columnNumber:9},void 0)},void 0,!1,{fileName:d,lineNumber:23,columnNumber:7},void 0)},void 0,!1,{fileName:d,lineNumber:22,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByAltText(`Obsidian gradient asset`)).toBeInTheDocument()}},h=[`InteractiveCropFrame`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'md' })}>
      <ImageCropper.Root defaultZoom={1}>
        <ImageCropper.Viewport>
          <ImageCropper.Image src={SAMPLE_PREVIEW_SVG} alt="Obsidian gradient asset" />
          <ImageCropper.Selection>
            <ImageCropper.Grid axis="horizontal" />
            <ImageCropper.Grid axis="vertical" />
            {ImageCropper.handles.map((position) => (
              <ImageCropper.Handle key={position} position={position} />
            ))}
          </ImageCropper.Selection>
        </ImageCropper.Viewport>
      </ImageCropper.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByAltText('Obsidian gradient asset')).toBeInTheDocument();
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as InteractiveCropFrame,h as __namedExportsOrder,f as default};