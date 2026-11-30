import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{m as r}from"./iframe-uPToTgfX.js";import{n as i,t as a}from"./command-palette-BGfIsj5Q.js";import{c as o,l as s,t as c}from"./jsx-dev-runtime-D4rDAZZq.js";function l(){let[e,t]=(0,u.useState)(`None`);return(0,d.jsxDEV)(`div`,{className:o({display:`flex`,alignItems:`center`,gap:`3`}),children:[(0,d.jsxDEV)(a,{actions:v,onSelectAction:e=>t(e.label)},void 0,!1,{fileName:g,lineNumber:25,columnNumber:7},this),(0,d.jsxDEV)(`output`,{className:o({fontFamily:`mono`,fontSize:`xs`,color:`fg.muted`}),children:[`Ran: `,e]},void 0,!0,{fileName:g,lineNumber:26,columnNumber:7},this)]},void 0,!0,{fileName:g,lineNumber:24,columnNumber:5},this)}var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),u=r(),s(),i(),d=c(),t(),{expect:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g=`/app/applet/src/shared/ui/command-palette/command-palette.stories.tsx`,_={title:`DesignSystem/Overlay/CommandPalette`,tags:[`autodocs`]},v=[{id:`theme`,label:`Toggle Light / Obsidian Theme`,group:`Theme`,shortcut:`T`},{id:`tokens`,label:`Open Design Tokens`,group:`Studio`,shortcut:`G T`},{id:`cssgen`,label:`Run Panda CSS Extraction`,group:`CLI`,shortcut:`⌘B`}],y={render:()=>(0,d.jsxDEV)(l,{},void 0,!1,{fileName:g,lineNumber:34,columnNumber:17},void 0),play:async({canvasElement:e})=>{let t=h(e);await p.click(t.getByRole(`button`,{name:/Command Palette/i}));let n=await t.findByRole(`textbox`,{name:`Search commands`});await p.type(n,`Panda`);let r=await t.findByRole(`option`,{name:/Run Panda CSS Extraction/i});await p.click(r),await m(()=>{f(t.getByText(`Ran: Run Panda CSS Extraction`)).toBeInTheDocument()})}},b=[`SearchAndExecuteCommand`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <CommandPaletteDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /Command Palette/i }));
    const search = await canvas.findByRole('textbox', { name: 'Search commands' });
    await userEvent.type(search, 'Panda');
    const option = await canvas.findByRole('option', { name: /Run Panda CSS Extraction/i });
    await userEvent.click(option);
    await waitFor(() => {
      expect(canvas.getByText('Ran: Run Panda CSS Extraction')).toBeInTheDocument();
    });
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as SearchAndExecuteCommand,b as __namedExportsOrder,_ as default};