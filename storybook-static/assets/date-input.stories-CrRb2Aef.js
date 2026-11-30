import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./date-input-BykYxW_H.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o(),c=a(),t(),{expect:l,userEvent:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/date-input/date-input.stories.tsx`,m={title:`DesignSystem/Form/DateInput`,tags:[`autodocs`]},h={render:()=>(0,c.jsxDEV)(`div`,{className:r({maxW:`xs`}),children:(0,c.jsxDEV)(s.Root,{locale:`en-US`,children:[(0,c.jsxDEV)(s.Label,{children:`Release Freeze Date`},void 0,!1,{fileName:p,lineNumber:18,columnNumber:9},void 0),(0,c.jsxDEV)(s.Control,{children:(0,c.jsxDEV)(s.SegmentGroup,{children:(0,c.jsxDEV)(s.Context,{children:e=>e.getSegments().map((e,t)=>(0,c.jsxDEV)(s.Segment,{segment:e},t,!1,{fileName:p,lineNumber:25,columnNumber:44},void 0))},void 0,!1,{fileName:p,lineNumber:21,columnNumber:13},void 0)},void 0,!1,{fileName:p,lineNumber:20,columnNumber:11},void 0)},void 0,!1,{fileName:p,lineNumber:19,columnNumber:9},void 0),(0,c.jsxDEV)(s.HiddenInput,{},void 0,!1,{fileName:p,lineNumber:30,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:17,columnNumber:7},void 0)},void 0,!1,{fileName:p,lineNumber:16,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e).getByRole(`spinbutton`,{name:/month/i});await u.click(t),await u.keyboard(`{ArrowUp}`);let n=0;await d(()=>{let e=Number(t.getAttribute(`aria-valuenow`));l(e).toBeGreaterThanOrEqual(1),l(e).toBeLessThanOrEqual(12),n=e});let r=String(n%12+1);await u.keyboard(`{ArrowUp}`),await d(()=>{l(t).toHaveAttribute(`aria-valuenow`,r)})}},g=[`SegmentedKeyboardDateInput`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <DateInput.Root locale="en-US">
        <DateInput.Label>Release Freeze Date</DateInput.Label>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInput.Context>
              {(api) =>
                api
                  .getSegments()
                  .map((segment, index) => <DateInput.Segment key={index} segment={segment} />)
              }
            </DateInput.Context>
          </DateInput.SegmentGroup>
        </DateInput.Control>
        <DateInput.HiddenInput />
      </DateInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const monthSpin = canvas.getByRole('spinbutton', { name: /month/i });
    await userEvent.click(monthSpin);
    await userEvent.keyboard('{ArrowUp}');
    let firstMonth = 0;
    await waitFor(() => {
      const val = Number(monthSpin.getAttribute('aria-valuenow'));
      expect(val).toBeGreaterThanOrEqual(1);
      expect(val).toBeLessThanOrEqual(12);
      firstMonth = val;
    });
    const expectedNext = String((firstMonth % 12) + 1);
    await userEvent.keyboard('{ArrowUp}');
    await waitFor(() => {
      expect(monthSpin).toHaveAttribute('aria-valuenow', expectedNext);
    });
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as SegmentedKeyboardDateInput,g as __namedExportsOrder,m as default};