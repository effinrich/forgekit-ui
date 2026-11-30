import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./x-BzYe6FKF.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./tags-input-DixXHjZj.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h=`/app/applet/src/shared/ui/tags-input/tags-input.stories.tsx`,g={title:`DesignSystem/Form/TagsInput`,tags:[`autodocs`]},_={render:()=>(0,u.jsxDEV)(`div`,{className:a({maxW:`sm`}),children:(0,u.jsxDEV)(l.Root,{defaultValue:[`ark-ui`,`panda-v2`],children:(0,u.jsxDEV)(l.Context,{children:e=>(0,u.jsxDEV)(u.Fragment,{children:[(0,u.jsxDEV)(l.Label,{children:`Design System Tags`},void 0,!1,{fileName:h,lineNumber:22,columnNumber:15},void 0),(0,u.jsxDEV)(l.Control,{children:[e.value.map((e,t)=>(0,u.jsxDEV)(l.Item,{index:t,value:e,children:[(0,u.jsxDEV)(l.ItemPreview,{children:[(0,u.jsxDEV)(l.ItemText,{children:e},void 0,!1,{fileName:h,lineNumber:27,columnNumber:23},void 0),(0,u.jsxDEV)(l.ItemDeleteTrigger,{"aria-label":`Remove ${e}`,children:(0,u.jsxDEV)(i,{className:a({h:`3`,w:`3`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:29,columnNumber:25},void 0)},void 0,!1,{fileName:h,lineNumber:28,columnNumber:23},void 0)]},void 0,!0,{fileName:h,lineNumber:26,columnNumber:21},void 0),(0,u.jsxDEV)(l.ItemInput,{},void 0,!1,{fileName:h,lineNumber:32,columnNumber:21},void 0)]},t,!0,{fileName:h,lineNumber:25,columnNumber:19},void 0)),(0,u.jsxDEV)(l.Input,{placeholder:`Add tag...`},void 0,!1,{fileName:h,lineNumber:35,columnNumber:17},void 0)]},void 0,!0,{fileName:h,lineNumber:23,columnNumber:15},void 0),(0,u.jsxDEV)(l.HiddenInput,{},void 0,!1,{fileName:h,lineNumber:37,columnNumber:15},void 0)]},void 0,!0,{fileName:h,lineNumber:21,columnNumber:13},void 0)},void 0,!1,{fileName:h,lineNumber:19,columnNumber:9},void 0)},void 0,!1,{fileName:h,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:h,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=m(e),n=t.getByPlaceholderText(`Add tag...`);await f.type(n,`oxlint{Enter}`),await p(()=>{d(t.getByText(`oxlint`)).toBeInTheDocument()})}},v=[`AddAndRemoveTags`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <TagsInput.Root defaultValue={['ark-ui', 'panda-v2']}>
        <TagsInput.Context>
          {(api) => (
            <>
              <TagsInput.Label>Design System Tags</TagsInput.Label>
              <TagsInput.Control>
                {api.value.map((value, index) => (
                  <TagsInput.Item key={index} index={index} value={value}>
                    <TagsInput.ItemPreview>
                      <TagsInput.ItemText>{value}</TagsInput.ItemText>
                      <TagsInput.ItemDeleteTrigger aria-label={\`Remove \${value}\`}>
                        <X className={css({ h: '3', w: '3' })} aria-hidden="true" />
                      </TagsInput.ItemDeleteTrigger>
                    </TagsInput.ItemPreview>
                    <TagsInput.ItemInput />
                  </TagsInput.Item>
                ))}
                <TagsInput.Input placeholder="Add tag..." />
              </TagsInput.Control>
              <TagsInput.HiddenInput />
            </>
          )}
        </TagsInput.Context>
      </TagsInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('Add tag...');
    await userEvent.type(input, 'oxlint{Enter}');
    await waitFor(() => {
      expect(canvas.getByText('oxlint')).toBeInTheDocument();
    });
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as AddAndRemoveTags,v as __namedExportsOrder,g as default};