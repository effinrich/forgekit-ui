import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./chevron-down-D9LR3zZE.js";import{n as a,t as o}from"./chevron-up-37-aeb_R.js";import{c as s,l as c,t as l}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as u,t as d}from"./number-input-4WBraLdv.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),c(),r(),a(),u(),f=l(),t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`/app/applet/src/shared/ui/number-input/number-input.stories.tsx`,v={title:`DesignSystem/Form/NumberInput`,tags:[`autodocs`]},y={render:()=>(0,f.jsxDEV)(`div`,{className:s({maxW:`xs`}),children:(0,f.jsxDEV)(d.Root,{defaultValue:`42`,min:1,max:100,children:[(0,f.jsxDEV)(d.Label,{children:`Library Components`},void 0,!1,{fileName:_,lineNumber:19,columnNumber:9},void 0),(0,f.jsxDEV)(d.Control,{children:[(0,f.jsxDEV)(d.Input,{},void 0,!1,{fileName:_,lineNumber:21,columnNumber:11},void 0),(0,f.jsxDEV)(`div`,{className:s({display:`grid`,gridTemplateRows:`repeat(2, minmax(0, 1fr))`}),children:[(0,f.jsxDEV)(d.IncrementTrigger,{"aria-label":`Increment`,children:(0,f.jsxDEV)(o,{className:s({h:`3`,w:`3`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:24,columnNumber:15},void 0)},void 0,!1,{fileName:_,lineNumber:23,columnNumber:13},void 0),(0,f.jsxDEV)(d.DecrementTrigger,{"aria-label":`Decrement`,children:(0,f.jsxDEV)(i,{className:s({h:`3`,w:`3`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:27,columnNumber:15},void 0)},void 0,!1,{fileName:_,lineNumber:26,columnNumber:13},void 0)]},void 0,!0,{fileName:_,lineNumber:22,columnNumber:11},void 0)]},void 0,!0,{fileName:_,lineNumber:20,columnNumber:9},void 0)]},void 0,!0,{fileName:_,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:_,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`spinbutton`);await p(n).toHaveValue(`42`),await m.click(t.getByRole(`button`,{name:`Increment`})),await h(async()=>{await p(n).toHaveValue(`43`)}),await m.click(t.getByRole(`button`,{name:`Decrement`})),await h(async()=>{await p(n).toHaveValue(`42`)})}},b=[`IncrementAndDecrement`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <NumberInput.Root defaultValue="42" min={1} max={100}>
        <NumberInput.Label>Library Components</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <div className={css({ display: 'grid', gridTemplateRows: 'repeat(2, minmax(0, 1fr))' })}>
            <NumberInput.IncrementTrigger aria-label="Increment">
              <ChevronUp className={css({ h: '3', w: '3' })} aria-hidden="true" />
            </NumberInput.IncrementTrigger>
            <NumberInput.DecrementTrigger aria-label="Decrement">
              <ChevronDown className={css({ h: '3', w: '3' })} aria-hidden="true" />
            </NumberInput.DecrementTrigger>
          </div>
        </NumberInput.Control>
      </NumberInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('spinbutton');
    await expect(input).toHaveValue('42');
    await userEvent.click(canvas.getByRole('button', { name: 'Increment' }));
    await waitFor(async () => {
      await expect(input).toHaveValue('43');
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Decrement' }));
    await waitFor(async () => {
      await expect(input).toHaveValue('42');
    });
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as IncrementAndDecrement,b as __namedExportsOrder,v as default};