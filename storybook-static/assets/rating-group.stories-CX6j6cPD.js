import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./star-tVxmpGgJ.js";import{c as a,l as o,t as s}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as c,t as l}from"./rating-group-C26_sr_s.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),r(),o(),c(),u=s(),t(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h=`/app/applet/src/shared/ui/rating-group/rating-group.stories.tsx`,g={title:`DesignSystem/Form/RatingGroup`,tags:[`autodocs`]},_={render:()=>(0,u.jsxDEV)(l.Root,{count:5,defaultValue:3,children:[(0,u.jsxDEV)(l.Label,{children:`Recipe Ergonomics Rating`},void 0,!1,{fileName:h,lineNumber:18,columnNumber:7},void 0),(0,u.jsxDEV)(l.Control,{children:(0,u.jsxDEV)(l.Context,{children:({items:e})=>e.map(e=>(0,u.jsxDEV)(l.Item,{index:e,children:(0,u.jsxDEV)(l.ItemContext,{children:({highlighted:e})=>(0,u.jsxDEV)(i,{className:a({h:`5`,w:`5`,fill:e?`currentColor`:`none`}),"aria-hidden":`true`},void 0,!1,{fileName:h,lineNumber:26,columnNumber:21},void 0)},void 0,!1,{fileName:h,lineNumber:24,columnNumber:17},void 0)},e,!1,{fileName:h,lineNumber:23,columnNumber:15},void 0))},void 0,!1,{fileName:h,lineNumber:20,columnNumber:9},void 0)},void 0,!1,{fileName:h,lineNumber:19,columnNumber:7},void 0),(0,u.jsxDEV)(l.HiddenInput,{},void 0,!1,{fileName:h,lineNumber:41,columnNumber:7},void 0)]},void 0,!0,{fileName:h,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=m(e).getByRole(`radio`,{name:/5 stars/i});await f.click(t),await p(()=>{d(t).toHaveAttribute(`aria-checked`,`true`)})}},v=[`InteractiveStarRating`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RatingGroup.Root count={5} defaultValue={3}>
      <RatingGroup.Label>Recipe Ergonomics Rating</RatingGroup.Label>
      <RatingGroup.Control>
        <RatingGroup.Context>
          {({ items }) =>
            items.map((item) => (
              <RatingGroup.Item key={item} index={item}>
                <RatingGroup.ItemContext>
                  {({ highlighted }) => (
                    <Star
                      className={css({
                        h: '5',
                        w: '5',
                        fill: highlighted ? 'currentColor' : 'none',
                      })}
                      aria-hidden="true"
                    />
                  )}
                </RatingGroup.ItemContext>
              </RatingGroup.Item>
            ))
          }
        </RatingGroup.Context>
      </RatingGroup.Control>
      <RatingGroup.HiddenInput />
    </RatingGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const fiveStars = canvas.getByRole('radio', { name: /5 stars/i });
    await userEvent.click(fiveStars);
    await waitFor(() => {
      expect(fiveStars).toHaveAttribute('aria-checked', 'true');
    });
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as InteractiveStarRating,v as __namedExportsOrder,g as default};