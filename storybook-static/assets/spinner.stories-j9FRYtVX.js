import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./spinner-Bam2DGBC.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=`/app/applet/src/shared/ui/spinner/spinner.stories.tsx`,f={title:`DesignSystem/DataDisplay/Spinner`,tags:[`autodocs`]},p={render:()=>(0,c.jsxDEV)(`div`,{className:r({display:`flex`,alignItems:`center`,gap:`4`}),children:[(0,c.jsxDEV)(s,{size:`sm`,label:`Loading recipes`},void 0,!1,{fileName:d,lineNumber:17,columnNumber:7},void 0),(0,c.jsxDEV)(s,{size:`md`,label:`Extracting CSS`},void 0,!1,{fileName:d,lineNumber:18,columnNumber:7},void 0),(0,c.jsxDEV)(s,{size:`lg`,label:`Building Storybook`},void 0,!1,{fileName:d,lineNumber:19,columnNumber:7},void 0)]},void 0,!0,{fileName:d,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByLabelText(`Extracting CSS`)).toBeVisible()}},m=[`Sizes`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ display: 'flex', alignItems: 'center', gap: '4' })}>
      <Spinner size="sm" label="Loading recipes" />
      <Spinner size="md" label="Extracting CSS" />
      <Spinner size="lg" label="Building Storybook" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('Extracting CSS')).toBeVisible();
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Sizes,m as __namedExportsOrder,f as default};