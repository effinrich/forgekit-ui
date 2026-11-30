import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{c as r,l as i,t as a}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as o,t as s}from"./button-DQjEcMW5.js";import{n as c,t as l}from"./card-Iyau47GG.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o(),c(),u=a(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=`/app/applet/src/shared/ui/card/card.stories.tsx`,m={title:`DesignSystem/DataDisplay/Card`,tags:[`autodocs`]},h=r({display:`grid`,gridTemplateColumns:{base:`1fr`,md:`repeat(2, minmax(0, 1fr))`},gap:`4`,maxW:`2xl`}),g={render:()=>(0,u.jsxDEV)(`div`,{className:h,children:[(0,u.jsxDEV)(l.Root,{variant:`outline`,size:`md`,children:[(0,u.jsxDEV)(l.Header,{children:[(0,u.jsxDEV)(l.Title,{children:`Outline Card`},void 0,!1,{fileName:p,lineNumber:27,columnNumber:11},void 0),(0,u.jsxDEV)(l.Description,{children:`Default 1px structural hairline.`},void 0,!1,{fileName:p,lineNumber:28,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:26,columnNumber:9},void 0),(0,u.jsxDEV)(l.Body,{children:`Single-elevation panel adapting to Obsidian and Light themes.`},void 0,!1,{fileName:p,lineNumber:30,columnNumber:9},void 0),(0,u.jsxDEV)(l.Footer,{children:(0,u.jsxDEV)(s,{variant:`outline`,size:`sm`,children:`Inspect`},void 0,!1,{fileName:p,lineNumber:32,columnNumber:11},void 0)},void 0,!1,{fileName:p,lineNumber:31,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:25,columnNumber:7},void 0),(0,u.jsxDEV)(l.Root,{variant:`subtle`,size:`sm`,children:[(0,u.jsxDEV)(l.Header,{children:[(0,u.jsxDEV)(l.Title,{children:`Subtle Card`},void 0,!1,{fileName:p,lineNumber:40,columnNumber:11},void 0),(0,u.jsxDEV)(l.Description,{children:`Quiet surface tint without outer hairline.`},void 0,!1,{fileName:p,lineNumber:41,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:39,columnNumber:9},void 0),(0,u.jsxDEV)(l.Body,{children:`Ideal for secondary callouts and compact metadata blocks.`},void 0,!1,{fileName:p,lineNumber:43,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:38,columnNumber:7},void 0),(0,u.jsxDEV)(l.Root,{variant:`elevated`,size:`md`,children:[(0,u.jsxDEV)(l.Header,{children:[(0,u.jsxDEV)(l.Title,{children:`Elevated Card`},void 0,!1,{fileName:p,lineNumber:48,columnNumber:11},void 0),(0,u.jsxDEV)(l.Description,{children:`Dual-theme semantic drop shadow.`},void 0,!1,{fileName:p,lineNumber:49,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:47,columnNumber:9},void 0),(0,u.jsxDEV)(l.Body,{children:`Uses semantic shadows.elevated token.`},void 0,!1,{fileName:p,lineNumber:51,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:46,columnNumber:7},void 0),(0,u.jsxDEV)(l.Root,{variant:`interactive`,size:`md`,children:[(0,u.jsxDEV)(l.Header,{children:[(0,u.jsxDEV)(l.Title,{children:`Interactive Card`},void 0,!1,{fileName:p,lineNumber:56,columnNumber:11},void 0),(0,u.jsxDEV)(l.Description,{children:`Accent hover border and focus-within outline.`},void 0,!1,{fileName:p,lineNumber:57,columnNumber:11},void 0)]},void 0,!0,{fileName:p,lineNumber:55,columnNumber:9},void 0),(0,u.jsxDEV)(l.Body,{children:`Built for selectable presets and catalog tiles.`},void 0,!1,{fileName:p,lineNumber:59,columnNumber:9},void 0)]},void 0,!0,{fileName:p,lineNumber:54,columnNumber:7},void 0)]},void 0,!0,{fileName:p,lineNumber:24,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=f(e);await d(t.getByRole(`heading`,{name:`Outline Card`})).toBeInTheDocument(),await d(t.getByRole(`heading`,{name:`Subtle Card`})).toBeInTheDocument(),await d(t.getByRole(`heading`,{name:`Elevated Card`})).toBeInTheDocument(),await d(t.getByRole(`heading`,{name:`Interactive Card`})).toBeInTheDocument()}},_=[`VariantsAndSizes`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={gridCss}>
      <Card.Root variant="outline" size="md">
        <Card.Header>
          <Card.Title>Outline Card</Card.Title>
          <Card.Description>Default 1px structural hairline.</Card.Description>
        </Card.Header>
        <Card.Body>Single-elevation panel adapting to Obsidian and Light themes.</Card.Body>
        <Card.Footer>
          <Button variant="outline" size="sm">
            Inspect
          </Button>
        </Card.Footer>
      </Card.Root>

      <Card.Root variant="subtle" size="sm">
        <Card.Header>
          <Card.Title>Subtle Card</Card.Title>
          <Card.Description>Quiet surface tint without outer hairline.</Card.Description>
        </Card.Header>
        <Card.Body>Ideal for secondary callouts and compact metadata blocks.</Card.Body>
      </Card.Root>

      <Card.Root variant="elevated" size="md">
        <Card.Header>
          <Card.Title>Elevated Card</Card.Title>
          <Card.Description>Dual-theme semantic drop shadow.</Card.Description>
        </Card.Header>
        <Card.Body>Uses semantic shadows.elevated token.</Card.Body>
      </Card.Root>

      <Card.Root variant="interactive" size="md">
        <Card.Header>
          <Card.Title>Interactive Card</Card.Title>
          <Card.Description>Accent hover border and focus-within outline.</Card.Description>
        </Card.Header>
        <Card.Body>Built for selectable presets and catalog tiles.</Card.Body>
      </Card.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Outline Card' })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: 'Subtle Card' })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: 'Elevated Card' })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: 'Interactive Card' })).toBeInTheDocument();
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as VariantsAndSizes,_ as __namedExportsOrder,m as default};