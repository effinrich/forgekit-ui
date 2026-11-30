import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./search-select-Oqxv1UCS.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,userEvent:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/search-select/search-select.stories.tsx`,m={title:`DesignSystem/Form/SearchSelect`,tags:[`autodocs`]},h=[{label:`Ark UI v5`,value:`ark`,description:`Headless Zag.js state machines`},{label:`Panda CSS v2`,value:`panda`,description:`Zero-runtime static atomic CSS`},{label:`Storybook 11`,value:`storybook`,description:`Component docs & Vitest runner`},{label:`Oxlint`,value:`oxlint`,description:`Rust linter enforcing zero inline styles`}],g={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`xs`}),children:(0,c.jsxDEV)(s,{label:`Stack Primitive`,options:h,placeholder:`Choose a primitive...`,searchPlaceholder:`Search stack...`},void 0,!1,{fileName:p,lineNumber:24,columnNumber:7},void 0)},void 0,!1,{fileName:p,lineNumber:23,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e),n=t.getByRole(`button`,{name:`Stack Primitive`});await u.click(n);let r=await t.findByRole(`textbox`,{name:`Search stack...`});await u.type(r,`Panda`);let i=await t.findByRole(`option`,{name:/Panda CSS v2/i});await u.click(i),await d(()=>{l(n).toHaveTextContent(`Panda CSS v2`)})}},_=[`SearchInsidePopoverMenu`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <SearchSelect
        label="Stack Primitive"
        options={frameworkOptions}
        placeholder="Choose a primitive..."
        searchPlaceholder="Search stack..."
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Stack Primitive' });
    await userEvent.click(trigger);

    const searchInput = await canvas.findByRole('textbox', { name: 'Search stack...' });
    await userEvent.type(searchInput, 'Panda');

    const option = await canvas.findByRole('option', { name: /Panda CSS v2/i });
    await userEvent.click(option);

    await waitFor(() => {
      expect(trigger).toHaveTextContent('Panda CSS v2');
    });
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as SearchInsidePopoverMenu,_ as __namedExportsOrder,m as default};