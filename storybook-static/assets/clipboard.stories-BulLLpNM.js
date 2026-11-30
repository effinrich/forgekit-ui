import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./check-XB4egX63.js";import{n as a,t as o}from"./copy-DUh4ON_w.js";import{c as s,l as c,t as l}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as u,t as d}from"./clipboard-DDXbeKAF.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),r(),a(),c(),u(),f=l(),t(),{expect:p,spyOn:m,userEvent:h,waitFor:g,within:_}=__STORYBOOK_MODULE_TEST__,v=`/app/applet/src/shared/ui/clipboard/clipboard.stories.tsx`,y={title:`DesignSystem/Primitives/Clipboard`,tags:[`autodocs`]},b={render:()=>(0,f.jsxDEV)(`div`,{className:s({maxW:`sm`}),children:(0,f.jsxDEV)(d.Root,{value:`npm install @ark-ui/react @pandacss/dev`,children:[(0,f.jsxDEV)(d.Label,{children:`Install Dependencies`},void 0,!1,{fileName:v,lineNumber:19,columnNumber:9},void 0),(0,f.jsxDEV)(d.Control,{children:[(0,f.jsxDEV)(d.Input,{readOnly:!0},void 0,!1,{fileName:v,lineNumber:21,columnNumber:11},void 0),(0,f.jsxDEV)(d.Trigger,{"aria-label":`Copy install command`,children:(0,f.jsxDEV)(d.Indicator,{copied:(0,f.jsxDEV)(f.Fragment,{children:[(0,f.jsxDEV)(i,{className:s({h:`3.5`,w:`3.5`,color:`accent.hover`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:26,columnNumber:19},void 0),(0,f.jsxDEV)(`span`,{children:`Copied`},void 0,!1,{fileName:v,lineNumber:30,columnNumber:19},void 0)]},void 0,!0,{fileName:v,lineNumber:25,columnNumber:17},void 0),children:[(0,f.jsxDEV)(o,{className:s({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:34,columnNumber:15},void 0),(0,f.jsxDEV)(`span`,{children:`Copy`},void 0,!1,{fileName:v,lineNumber:35,columnNumber:15},void 0)]},void 0,!0,{fileName:v,lineNumber:23,columnNumber:13},void 0)},void 0,!1,{fileName:v,lineNumber:22,columnNumber:11},void 0)]},void 0,!0,{fileName:v,lineNumber:20,columnNumber:9},void 0)]},void 0,!0,{fileName:v,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:v,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=_(e),n=m(navigator.clipboard,`writeText`).mockResolvedValue(void 0);try{let e=t.getByRole(`button`,{name:`Copy install command`});await p(t.getByLabelText(`Install Dependencies`)).toHaveValue(`npm install @ark-ui/react @pandacss/dev`),await h.click(e),await g(()=>{p(n).toHaveBeenCalledWith(`npm install @ark-ui/react @pandacss/dev`),p(t.getByText(`Copied`)).toBeVisible()})}finally{n.mockRestore()}}},x=[`CopyCommandToClipboard`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <Clipboard.Root value="npm install @ark-ui/react @pandacss/dev">
        <Clipboard.Label>Install Dependencies</Clipboard.Label>
        <Clipboard.Control>
          <Clipboard.Input readOnly />
          <Clipboard.Trigger aria-label="Copy install command">
            <Clipboard.Indicator
              copied={
                <>
                  <Check
                    className={css({ h: '3.5', w: '3.5', color: 'accent.hover' })}
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </>
              }
            >
              <Copy className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
              <span>Copy</span>
            </Clipboard.Indicator>
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const writeTextSpy = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    try {
      const trigger = canvas.getByRole('button', { name: 'Copy install command' });
      await expect(canvas.getByLabelText('Install Dependencies')).toHaveValue(
        'npm install @ark-ui/react @pandacss/dev'
      );
      await userEvent.click(trigger);
      await waitFor(() => {
        expect(writeTextSpy).toHaveBeenCalledWith('npm install @ark-ui/react @pandacss/dev');
        expect(canvas.getByText('Copied')).toBeVisible();
      });
    } finally {
      writeTextSpy.mockRestore();
    }
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as CopyCommandToClipboard,x as __namedExportsOrder,y as default};