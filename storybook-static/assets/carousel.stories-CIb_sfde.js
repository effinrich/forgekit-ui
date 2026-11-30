import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{n as r,t as i}from"./chevron-left-BJySQ6AX.js";import{n as a,t as o}from"./chevron-right-534i4gp0.js";import{c as s,l as c,t as l}from"./jsx-dev-runtime-D4rDAZZq.js";import{n as u,t as d}from"./carousel-D_eE_vjw.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),r(),a(),c(),u(),f=l(),t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`/app/applet/src/shared/ui/carousel/carousel.stories.tsx`,v={title:`DesignSystem/DataDisplay/Carousel`,tags:[`autodocs`]},y=[{title:`Zero-Runtime Extraction`,detail:`Panda CSS v2 compiles recipes into atomic CSS layers ahead of time.`},{title:`Zag.js State Machines`,detail:`Ark UI v5 handles keyboard navigation, focus traps, and ARIA contracts.`},{title:`Dual-Theme Semantics`,detail:`Obsidian dark and Alabaster high-contrast light resolve via CSS custom properties.`}],b={render:()=>(0,f.jsxDEV)(`div`,{className:s({maxW:`md`}),children:(0,f.jsxDEV)(d.Root,{slideCount:y.length,defaultPage:0,children:[(0,f.jsxDEV)(d.ItemGroup,{children:y.map((e,t)=>(0,f.jsxDEV)(d.Item,{index:t,children:[(0,f.jsxDEV)(`p`,{className:s({fontFamily:`mono`,fontSize:`2xs`,color:`accent.hover`}),children:[`SLIDE 0`,t+1]},void 0,!0,{fileName:_,lineNumber:37,columnNumber:15},void 0),(0,f.jsxDEV)(`h3`,{className:s({fontSize:`md`,fontWeight:`600`,color:`fg.strong`,mt:`1`}),children:e.title},void 0,!1,{fileName:_,lineNumber:40,columnNumber:15},void 0),(0,f.jsxDEV)(`p`,{className:s({fontSize:`xs`,color:`fg.muted`,mt:`1.5`}),children:e.detail},void 0,!1,{fileName:_,lineNumber:45,columnNumber:15},void 0)]},e.title,!0,{fileName:_,lineNumber:36,columnNumber:13},void 0))},void 0,!1,{fileName:_,lineNumber:34,columnNumber:9},void 0),(0,f.jsxDEV)(d.Control,{children:[(0,f.jsxDEV)(d.PrevTrigger,{"aria-label":`Previous slide`,children:[(0,f.jsxDEV)(i,{className:s({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:53,columnNumber:13},void 0),(0,f.jsxDEV)(`span`,{children:`Prev`},void 0,!1,{fileName:_,lineNumber:54,columnNumber:13},void 0)]},void 0,!0,{fileName:_,lineNumber:52,columnNumber:11},void 0),(0,f.jsxDEV)(d.IndicatorGroup,{children:y.map((e,t)=>(0,f.jsxDEV)(d.Indicator,{index:t,"aria-label":`Go to slide ${t+1}`},e.title,!1,{fileName:_,lineNumber:58,columnNumber:15},void 0))},void 0,!1,{fileName:_,lineNumber:56,columnNumber:11},void 0),(0,f.jsxDEV)(d.NextTrigger,{"aria-label":`Next slide`,children:[(0,f.jsxDEV)(`span`,{children:`Next`},void 0,!1,{fileName:_,lineNumber:66,columnNumber:13},void 0),(0,f.jsxDEV)(o,{className:s({h:`3.5`,w:`3.5`}),"aria-hidden":`true`},void 0,!1,{fileName:_,lineNumber:67,columnNumber:13},void 0)]},void 0,!0,{fileName:_,lineNumber:65,columnNumber:11},void 0)]},void 0,!0,{fileName:_,lineNumber:51,columnNumber:9},void 0)]},void 0,!0,{fileName:_,lineNumber:33,columnNumber:7},void 0)},void 0,!1,{fileName:_,lineNumber:32,columnNumber:5},void 0),play:async({canvasElement:e})=>{let t=g(e).getByRole(`button`,{name:`Go to slide 2`});await m.click(t),await h(()=>{p(t).toHaveAttribute(`data-current`,``)})}},x=[`SlideDeckNavigation`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={css({ maxW: 'md' })}>
      <Carousel.Root slideCount={SLIDES.length} defaultPage={0}>
        <Carousel.ItemGroup>
          {SLIDES.map((slide, index) => (
            <Carousel.Item key={slide.title} index={index}>
              <p className={css({ fontFamily: 'mono', fontSize: '2xs', color: 'accent.hover' })}>
                SLIDE 0{index + 1}
              </p>
              <h3
                className={css({ fontSize: 'md', fontWeight: '600', color: 'fg.strong', mt: '1' })}
              >
                {slide.title}
              </h3>
              <p className={css({ fontSize: 'xs', color: 'fg.muted', mt: '1.5' })}>
                {slide.detail}
              </p>
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.Control>
          <Carousel.PrevTrigger aria-label="Previous slide">
            <ChevronLeft className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
            <span>Prev</span>
          </Carousel.PrevTrigger>
          <Carousel.IndicatorGroup>
            {SLIDES.map((slide, index) => (
              <Carousel.Indicator
                key={slide.title}
                index={index}
                aria-label={\`Go to slide \${index + 1}\`}
              />
            ))}
          </Carousel.IndicatorGroup>
          <Carousel.NextTrigger aria-label="Next slide">
            <span>Next</span>
            <ChevronRight className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          </Carousel.NextTrigger>
        </Carousel.Control>
      </Carousel.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const secondIndicator = canvas.getByRole('button', { name: 'Go to slide 2' });
    await userEvent.click(secondIndicator);
    await waitFor(() => {
      expect(secondIndicator).toHaveAttribute('data-current', '');
    });
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as SlideDeckNavigation,x as __namedExportsOrder,v as default};