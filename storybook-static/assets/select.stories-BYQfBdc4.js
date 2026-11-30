import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./check-XB4egX63.js";import{n as a,t as o}from"./chevron-down-D9LR3zZE.js";import{c as s,l as c,t as l}from"./jsx-dev-runtime-D4rDAZZq.js";import{t as u}from"./list-collection-Bi-LrUta.js";import{n as d,t as f}from"./select-Bnd-lnVl.js";var p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),r(),a(),c(),d(),p=l(),t(),{expect:m,userEvent:h,waitFor:g,within:_}=__STORYBOOK_MODULE_TEST__,v=`/app/applet/src/shared/ui/select/select.stories.tsx`,y={title:`DesignSystem/Form/Select`,tags:[`autodocs`]},b=[{label:`Obsidian Dark`,value:`obsidian`,group:`Themes`},{label:`High-Contrast Light`,value:`light`,group:`Themes`},{label:`Panda CSS v2`,value:`panda-v2`,group:`Engine`},{label:`Ark UI v5`,value:`ark-v5`,group:`Engine`}],x=u({items:b}),S={render:()=>(0,p.jsxDEV)(`div`,{className:s({maxW:`xs`}),children:(0,p.jsxDEV)(f.Root,{collection:x,size:`md`,children:[(0,p.jsxDEV)(f.Label,{children:`Preset Target`},void 0,!1,{fileName:v,lineNumber:28,columnNumber:9},void 0),(0,p.jsxDEV)(f.Control,{children:[(0,p.jsxDEV)(f.Trigger,{children:[(0,p.jsxDEV)(f.ValueText,{placeholder:`Select preset target...`},void 0,!1,{fileName:v,lineNumber:31,columnNumber:13},void 0),(0,p.jsxDEV)(f.Indicator,{children:(0,p.jsxDEV)(o,{className:s({h:`4`,w:`4`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:33,columnNumber:15},void 0)},void 0,!1,{fileName:v,lineNumber:32,columnNumber:13},void 0)]},void 0,!0,{fileName:v,lineNumber:30,columnNumber:11},void 0),(0,p.jsxDEV)(f.ClearTrigger,{children:`Clear`},void 0,!1,{fileName:v,lineNumber:36,columnNumber:11},void 0)]},void 0,!0,{fileName:v,lineNumber:29,columnNumber:9},void 0),(0,p.jsxDEV)(f.Positioner,{children:(0,p.jsxDEV)(f.Content,{children:[`Themes`,`Engine`].map(e=>(0,p.jsxDEV)(f.ItemGroup,{children:[(0,p.jsxDEV)(f.ItemGroupLabel,{children:e},void 0,!1,{fileName:v,lineNumber:42,columnNumber:17},void 0),b.filter(t=>t.group===e).map(e=>(0,p.jsxDEV)(f.Item,{item:e,children:[(0,p.jsxDEV)(f.ItemText,{children:e.label},void 0,!1,{fileName:v,lineNumber:47,columnNumber:23},void 0),(0,p.jsxDEV)(f.ItemIndicator,{children:(0,p.jsxDEV)(i,{className:s({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:v,lineNumber:49,columnNumber:25},void 0)},void 0,!1,{fileName:v,lineNumber:48,columnNumber:23},void 0)]},e.value,!0,{fileName:v,lineNumber:46,columnNumber:21},void 0))]},e,!0,{fileName:v,lineNumber:41,columnNumber:15},void 0))},void 0,!1,{fileName:v,lineNumber:39,columnNumber:11},void 0)},void 0,!1,{fileName:v,lineNumber:38,columnNumber:9},void 0),(0,p.jsxDEV)(f.HiddenSelect,{},void 0,!1,{fileName:v,lineNumber:57,columnNumber:9},void 0)]},void 0,!0,{fileName:v,lineNumber:27,columnNumber:7},void 0)},void 0,!1,{fileName:v,lineNumber:26,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`combobox`,{name:/Preset Target/i});await h.click(n);let r=await t.findByRole(`option`,{name:`Panda CSS v2`});await h.click(r),await g(()=>{m(n).toHaveTextContent(`Panda CSS v2`)})}},C=[`GroupedSelectMenu`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <Select.Root collection={collection} size="md">
        <Select.Label>Preset Target</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Select preset target..." />
            <Select.Indicator>
              <ChevronDown className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </Select.Indicator>
          </Select.Trigger>
          <Select.ClearTrigger>Clear</Select.ClearTrigger>
        </Select.Control>
        <Select.Positioner>
          <Select.Content>
            {['Themes', 'Engine'].map((groupName) => (
              <Select.ItemGroup key={groupName}>
                <Select.ItemGroupLabel>{groupName}</Select.ItemGroupLabel>
                {groupedItems
                  .filter((item) => item.group === groupName)
                  .map((item) => (
                    <Select.Item key={item.value} item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator>
                        <Check className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
              </Select.ItemGroup>
            ))}
          </Select.Content>
        </Select.Positioner>
        <Select.HiddenSelect />
      </Select.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', { name: /Preset Target/i });
    await userEvent.click(trigger);
    const option = await canvas.findByRole('option', { name: 'Panda CSS v2' });
    await userEvent.click(option);
    await waitFor(() => {
      expect(trigger).toHaveTextContent('Panda CSS v2');
    });
  },
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as GroupedSelectMenu,C as __namedExportsOrder,y as default};