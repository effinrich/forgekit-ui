import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./trash-2-CZ2jWmDV.js";import{n as a,t as o}from"./upload-XM3vhV6t.js";import{c as s,l as c,t as l}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as u,t as d}from"./file-upload-CHLc2nzI.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),r(),a(),c(),u(),f=l(),t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`/app/applet/src/shared/ui/file-upload/file-upload.stories.tsx`,v={title:`DesignSystem/Form/FileUpload`,tags:[`autodocs`]},y={render:()=>(0,f.jsxDEV)(`div`,{className:s({maxW:`sm`}),children:(0,f.jsxDEV)(d.Root,{maxFiles:3,children:[(0,f.jsxDEV)(d.Label,{children:`Token Preset JSON`},void 0,!1,{fileName:_,lineNumber:19,columnNumber:9},void 0),(0,f.jsxDEV)(d.Dropzone,{children:[(0,f.jsxDEV)(o,{className:s({h:`4`,w:`4`,color:`accent.hover`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:21,columnNumber:11},void 0),(0,f.jsxDEV)(`span`,{children:`Drop design token files here`},void 0,!1,{fileName:_,lineNumber:22,columnNumber:11},void 0),(0,f.jsxDEV)(d.Trigger,{children:`Browse Files`},void 0,!1,{fileName:_,lineNumber:23,columnNumber:11},void 0)]},void 0,!0,{fileName:_,lineNumber:20,columnNumber:9},void 0),(0,f.jsxDEV)(d.ItemGroup,{children:(0,f.jsxDEV)(d.Context,{children:({acceptedFiles:e})=>e.map(e=>(0,f.jsxDEV)(d.Item,{file:e,children:[(0,f.jsxDEV)(`div`,{children:[(0,f.jsxDEV)(d.ItemName,{},void 0,!1,{fileName:_,lineNumber:31,columnNumber:21},void 0),(0,f.jsxDEV)(d.ItemSizeText,{},void 0,!1,{fileName:_,lineNumber:32,columnNumber:21},void 0)]},void 0,!0,{fileName:_,lineNumber:30,columnNumber:19},void 0),(0,f.jsxDEV)(d.ItemDeleteTrigger,{"aria-label":`Remove ${e.name}`,children:(0,f.jsxDEV)(i,{className:s({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:35,columnNumber:21},void 0)},void 0,!1,{fileName:_,lineNumber:34,columnNumber:19},void 0)]},e.name,!0,{fileName:_,lineNumber:29,columnNumber:17},void 0))},void 0,!1,{fileName:_,lineNumber:26,columnNumber:11},void 0)},void 0,!1,{fileName:_,lineNumber:25,columnNumber:9},void 0),(0,f.jsxDEV)(d.HiddenInput,{},void 0,!1,{fileName:_,lineNumber:42,columnNumber:9},void 0)]},void 0,!0,{fileName:_,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:_,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=g(e),n=e.querySelector(`input[type="file"]`);if(p(n).not.toBeNull(),!(n instanceof HTMLInputElement))return;let r=new File([`{"tokens":{}}`],`obsidian-tokens.json`,{type:`application/json`});await m.upload(n,r),await h(()=>{p(t.getByText(`obsidian-tokens.json`)).toBeInTheDocument()})}},b=[`UploadAndRemoveFile`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <FileUpload.Root maxFiles={3}>
        <FileUpload.Label>Token Preset JSON</FileUpload.Label>
        <FileUpload.Dropzone>
          <Upload className={css({ h: '4', w: '4', color: 'accent.hover' })} aria-hidden="true" />
          <span>Drop design token files here</span>
          <FileUpload.Trigger>Browse Files</FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.ItemGroup>
          <FileUpload.Context>
            {({ acceptedFiles }) =>
              acceptedFiles.map((file) => (
                <FileUpload.Item key={file.name} file={file}>
                  <div>
                    <FileUpload.ItemName />
                    <FileUpload.ItemSizeText />
                  </div>
                  <FileUpload.ItemDeleteTrigger aria-label={\`Remove \${file.name}\`}>
                    <Trash2 className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
                  </FileUpload.ItemDeleteTrigger>
                </FileUpload.Item>
              ))
            }
          </FileUpload.Context>
        </FileUpload.ItemGroup>
        <FileUpload.HiddenInput />
      </FileUpload.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvasElement.querySelector('input[type="file"]');
    expect(input).not.toBeNull();
    if (!(input instanceof HTMLInputElement)) return;
    const file = new File(['{"tokens":{}}'], 'obsidian-tokens.json', {
      type: 'application/json',
    });
    await userEvent.upload(input, file);
    await waitFor(() => {
      expect(canvas.getByText('obsidian-tokens.json')).toBeInTheDocument();
    });
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as UploadAndRemoveFile,b as __namedExportsOrder,v as default};