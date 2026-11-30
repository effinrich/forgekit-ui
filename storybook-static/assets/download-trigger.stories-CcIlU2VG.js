import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./download-VmRsHwNt.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./download-trigger-D3D_9wvI.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/download-trigger/download-trigger.stories.tsx`,m={title:`DesignSystem/Primitives/DownloadTrigger`,tags:[`autodocs`]},h=JSON.stringify({preset:`obsidianPreset`,components:84},null,2),g={render:()=>(0,u.jsxDEV)(`div`,{className:a({display:`flex`,alignItems:`center`,gap:`3`}),children:[(0,u.jsxDEV)(l,{variant:`solid`,size:`sm`,data:h,fileName:`obsidian-preset.json`,mimeType:`application/json`,children:[(0,u.jsxDEV)(i,{className:a({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:p,lineNumber:27,columnNumber:9},void 0),(0,u.jsxDEV)(`span`,{children:`Export JSON`},void 0,!1,{fileName:p,lineNumber:28,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:20,columnNumber:7},void 0),(0,u.jsxDEV)(l,{variant:`outline`,size:`sm`,data:`/* Obsidian Tokens */`,fileName:`tokens.css`,mimeType:`text/css`,children:[(0,u.jsxDEV)(i,{className:a({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:p,lineNumber:37,columnNumber:9},void 0),(0,u.jsxDEV)(`span`,{children:`Export CSS`},void 0,!1,{fileName:p,lineNumber:38,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:30,columnNumber:7},void 0)]},void 0,!0,{fileName:p,lineNumber:19,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await d(t.getByRole(`button`,{name:`Export JSON`})).toBeInTheDocument(),await d(t.getByRole(`button`,{name:`Export CSS`})).toBeInTheDocument()}},_=[`ExportPresetJson`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', alignItems: 'center', gap: '3' })}>
      <DownloadTrigger
        variant="solid"
        size="sm"
        data={SAMPLE_JSON}
        fileName="obsidian-preset.json"
        mimeType="application/json"
      >
        <Download className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
        <span>Export JSON</span>
      </DownloadTrigger>
      <DownloadTrigger
        variant="outline"
        size="sm"
        data="/* Obsidian Tokens */"
        fileName="tokens.css"
        mimeType="text/css"
      >
        <Download className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
        <span>Export CSS</span>
      </DownloadTrigger>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Export JSON' })).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Export CSS' })).toBeInTheDocument();
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ExportPresetJson,_ as __namedExportsOrder,m as default};