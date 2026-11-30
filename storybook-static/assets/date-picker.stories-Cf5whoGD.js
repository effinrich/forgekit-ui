import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./calendar-CkGx4oXJ.js";import{n as a,t as o}from"./chevron-left-BJySQ6AX.js";import{n as s,t as c}from"./chevron-right-534i4gp0.js";import{c as l,l as u,t as d}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as f,t as p}from"./date-picker-B5Hjm2r-.js";var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),u(),r(),a(),s(),f(),m=d(),t(),{expect:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v=`/app/applet/src/shared/ui/date-picker/date-picker.stories.tsx`,y={title:`DesignSystem/Form/DatePicker`,tags:[`autodocs`]},b={render:()=>(0,m.jsxDEV)(`div`,{className:l({maxW:`xs`}),children:(0,m.jsxDEV)(p.Root,{children:[(0,m.jsxDEV)(p.Label,{children:`Target Cutover Date`},void 0,!1,{fileName:v,lineNumber:19,columnNumber:9},void 0),(0,m.jsxDEV)(p.Control,{children:[(0,m.jsxDEV)(p.Input,{},void 0,!1,{fileName:v,lineNumber:21,columnNumber:11},void 0),(0,m.jsxDEV)(p.Trigger,{"aria-label":`Open calendar`,children:(0,m.jsxDEV)(i,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:23,columnNumber:13},void 0)},void 0,!1,{fileName:v,lineNumber:22,columnNumber:11},void 0)]},void 0,!0,{fileName:v,lineNumber:20,columnNumber:9},void 0),(0,m.jsxDEV)(p.Positioner,{children:(0,m.jsxDEV)(p.Content,{children:(0,m.jsxDEV)(p.View,{view:`day`,children:(0,m.jsxDEV)(p.Context,{children:e=>(0,m.jsxDEV)(m.Fragment,{children:[(0,m.jsxDEV)(p.ViewControl,{children:[(0,m.jsxDEV)(p.PrevTrigger,{"aria-label":`Previous month`,children:(0,m.jsxDEV)(o,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:34,columnNumber:25},void 0)},void 0,!1,{fileName:v,lineNumber:33,columnNumber:23},void 0),(0,m.jsxDEV)(p.ViewTrigger,{children:(0,m.jsxDEV)(p.RangeText,{},void 0,!1,{fileName:v,lineNumber:37,columnNumber:25},void 0)},void 0,!1,{fileName:v,lineNumber:36,columnNumber:23},void 0),(0,m.jsxDEV)(p.NextTrigger,{"aria-label":`Next month`,children:(0,m.jsxDEV)(c,{className:l({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:40,columnNumber:25},void 0)},void 0,!1,{fileName:v,lineNumber:39,columnNumber:23},void 0)]},void 0,!0,{fileName:v,lineNumber:32,columnNumber:21},void 0),(0,m.jsxDEV)(p.Table,{children:[(0,m.jsxDEV)(p.TableHead,{children:(0,m.jsxDEV)(p.TableRow,{children:e.weekDays.map((e,t)=>(0,m.jsxDEV)(p.TableHeader,{children:e.short},t,!1,{fileName:v,lineNumber:47,columnNumber:29},void 0))},void 0,!1,{fileName:v,lineNumber:45,columnNumber:25},void 0)},void 0,!1,{fileName:v,lineNumber:44,columnNumber:23},void 0),(0,m.jsxDEV)(p.TableBody,{children:e.weeks.map((e,t)=>(0,m.jsxDEV)(p.TableRow,{children:e.map((e,t)=>(0,m.jsxDEV)(p.TableCell,{value:e,children:(0,m.jsxDEV)(p.TableCellTrigger,{children:e.day},void 0,!1,{fileName:v,lineNumber:58,columnNumber:33},void 0)},t,!1,{fileName:v,lineNumber:57,columnNumber:31},void 0))},t,!1,{fileName:v,lineNumber:55,columnNumber:27},void 0))},void 0,!1,{fileName:v,lineNumber:53,columnNumber:23},void 0)]},void 0,!0,{fileName:v,lineNumber:43,columnNumber:21},void 0)]},void 0,!0,{fileName:v,lineNumber:31,columnNumber:19},void 0)},void 0,!1,{fileName:v,lineNumber:29,columnNumber:15},void 0)},void 0,!1,{fileName:v,lineNumber:28,columnNumber:13},void 0)},void 0,!1,{fileName:v,lineNumber:27,columnNumber:11},void 0)},void 0,!1,{fileName:v,lineNumber:26,columnNumber:9},void 0)]},void 0,!0,{fileName:v,lineNumber:18,columnNumber:7},void 0)},void 0,!1,{fileName:v,lineNumber:17,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`button`,{name:`Open calendar`});await g.click(n);let r=await t.findByRole(`button`,{name:/15/});await g.click(r),await h(t.getByRole(`textbox`)).not.toHaveValue(``)}},x=[`OpenCalendarAndSelectDay`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <DatePicker.Root>
        <DatePicker.Label>Target Cutover Date</DatePicker.Label>
        <DatePicker.Control>
          <DatePicker.Input />
          <DatePicker.Trigger aria-label="Open calendar">
            <Calendar className={css({ h: '4', w: '4' })} aria-hidden="true" />
          </DatePicker.Trigger>
        </DatePicker.Control>
        <DatePicker.Positioner>
          <DatePicker.Content>
            <DatePicker.View view="day">
              <DatePicker.Context>
                {(datePicker) => (
                  <>
                    <DatePicker.ViewControl>
                      <DatePicker.PrevTrigger aria-label="Previous month">
                        <ChevronLeft className={css({ h: '4', w: '4' })} aria-hidden="true" />
                      </DatePicker.PrevTrigger>
                      <DatePicker.ViewTrigger>
                        <DatePicker.RangeText />
                      </DatePicker.ViewTrigger>
                      <DatePicker.NextTrigger aria-label="Next month">
                        <ChevronRight className={css({ h: '4', w: '4' })} aria-hidden="true" />
                      </DatePicker.NextTrigger>
                    </DatePicker.ViewControl>
                    <DatePicker.Table>
                      <DatePicker.TableHead>
                        <DatePicker.TableRow>
                          {datePicker.weekDays.map((weekDay, id) => (
                            <DatePicker.TableHeader key={id}>
                              {weekDay.short}
                            </DatePicker.TableHeader>
                          ))}
                        </DatePicker.TableRow>
                      </DatePicker.TableHead>
                      <DatePicker.TableBody>
                        {datePicker.weeks.map((week, id) => (
                          <DatePicker.TableRow key={id}>
                            {week.map((day, dayIndex) => (
                              <DatePicker.TableCell key={dayIndex} value={day}>
                                <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                              </DatePicker.TableCell>
                            ))}
                          </DatePicker.TableRow>
                        ))}
                      </DatePicker.TableBody>
                    </DatePicker.Table>
                  </>
                )}
              </DatePicker.Context>
            </DatePicker.View>
          </DatePicker.Content>
        </DatePicker.Positioner>
      </DatePicker.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Open calendar' });
    await userEvent.click(trigger);
    const dayFifteen = await canvas.findByRole('button', { name: /15/ });
    await userEvent.click(dayFifteen);
    await expect(canvas.getByRole('textbox')).not.toHaveValue('');
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as OpenCalendarAndSelectDay,x as __namedExportsOrder,y as default};