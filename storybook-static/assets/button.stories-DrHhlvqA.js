import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./button-DQjEcMW5.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),t(),{expect:a,fn:o,userEvent:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`DesignSystem/Primitives/Button`,component:i,tags:[`autodocs`],args:{children:`Run Codemod`,variant:`solid`,size:`md`,onClick:o()}},u={play:async({canvasElement:e,args:t})=>{let n=c(e).getByRole(`button`,{name:`Run Codemod`});await a(n.getAttribute(`style`)).toBeNull(),await s.click(n),await a(t.onClick).toHaveBeenCalledTimes(1)}},d={args:{loading:!0,children:`Extracting CSS`},play:async({canvasElement:e})=>{let t=c(e).getByRole(`button`,{name:`Extracting CSS`});await a(t).toBeDisabled(),await a(t).toHaveAttribute(`data-loading`,``)}},f=[`SolidClickInteraction`,`LoadingState`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Run Codemod' });
    await expect(button.getAttribute('style')).toBeNull();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { loading: true, children: 'Extracting CSS' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Extracting CSS' });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('data-loading', '');
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as LoadingState,u as SolidClickInteraction,f as __namedExportsOrder,l as default};