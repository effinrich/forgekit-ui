import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./editable-BTUnuVjF.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,userEvent:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/editable/editable.stories.tsx`,m={title:`DesignSystem/Form/Editable`,tags:[`autodocs`]},h={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`sm`}),children:(0,c.jsxDEV)(s.Root,{defaultValue:`Obsidian UI Kit`,children:[(0,c.jsxDEV)(s.Label,{children:`Design System Title`},void 0,!1,{fileName:p,lineNumber:18,columnNumber:9},void 0),(0,c.jsxDEV)(s.Area,{children:[(0,c.jsxDEV)(s.Input,{},void 0,!1,{fileName:p,lineNumber:20,columnNumber:11},void 0),(0,c.jsxDEV)(s.Preview,{},void 0,!1,{fileName:p,lineNumber:21,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:19,columnNumber:9},void 0),(0,c.jsxDEV)(s.Context,{children:e=>(0,c.jsxDEV)(s.Control,{children:e.editing?(0,c.jsxDEV)(c.Fragment,{children:[(0,c.jsxDEV)(s.SubmitTrigger,{children:`Save`},void 0,!1,{fileName:p,lineNumber:28,columnNumber:19},void 0),(0,c.jsxDEV)(s.CancelTrigger,{children:`Cancel`},void 0,!1,{fileName:p,lineNumber:29,columnNumber:19},void 0)]},void 0,!0,{fileName:p,lineNumber:27,columnNumber:17},void 0):(0,c.jsxDEV)(s.EditTrigger,{children:`Edit`},void 0,!1,{fileName:p,lineNumber:32,columnNumber:17},void 0)},void 0,!1,{fileName:p,lineNumber:25,columnNumber:13},void 0)},void 0,!1,{fileName:p,lineNumber:23,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:17,columnNumber:7},void 0)},void 0,!1,{fileName:p,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await u.click(t.getByRole(`button`,{name:/edit/i}));let n=t.getByRole(`textbox`,{name:`Design System Title`});await u.clear(n),await u.type(n,`Obsidian v2`),await u.click(t.getByRole(`button`,{name:/save|submit/i})),await d(()=>{l(t.getByText(`Obsidian v2`)).toBeInTheDocument()})}},g=[`InlineEditAndSave`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <Editable.Root defaultValue="Obsidian UI Kit">
        <Editable.Label>Design System Title</Editable.Label>
        <Editable.Area>
          <Editable.Input />
          <Editable.Preview />
        </Editable.Area>
        <Editable.Context>
          {(api) => (
            <Editable.Control>
              {api.editing ? (
                <>
                  <Editable.SubmitTrigger>Save</Editable.SubmitTrigger>
                  <Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
                </>
              ) : (
                <Editable.EditTrigger>Edit</Editable.EditTrigger>
              )}
            </Editable.Control>
          )}
        </Editable.Context>
      </Editable.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /edit/i }));
    const input = canvas.getByRole('textbox', { name: 'Design System Title' });
    await userEvent.clear(input);
    await userEvent.type(input, 'Obsidian v2');
    await userEvent.click(canvas.getByRole('button', { name: /save|submit/i }));
    await waitFor(() => {
      expect(canvas.getByText('Obsidian v2')).toBeInTheDocument();
    });
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as InlineEditAndSave,g as __namedExportsOrder,m as default};