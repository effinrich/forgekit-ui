import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-BBgY7aNO.js";import{m as r}from"./iframe-uPToTgfX.js";import{t as i}from"./jsx-dev-runtime-D4rDAZZq.js";import{a,i as o,n as s,o as c,r as l,t as u}from"./hooks-CBRoBYV7.js";function d(){let[e,t]=(0,f.useState)(a);return s(e,!0),(0,p.jsxDEV)(l,{config:e,onChange:t},void 0,!1,{fileName:v,lineNumber:12,columnNumber:10},this)}var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),f=r(),c(),u(),o(),p=i(),t(),{expect:m,userEvent:h,waitFor:g,within:_}=__STORYBOOK_MODULE_TEST__,v=`/app/applet/src/features/theme-builder/theme-builder-view/theme-builder-view.stories.tsx`,y={title:`Features/ThemeBuilderView`,component:d},b={play:async({canvasElement:e})=>{let t=_(e);await m(t.getByRole(`heading`,{name:/Theme Builder & Exporter/i})).toBeInTheDocument(),await h.click(t.getByRole(`button`,{name:`Slate`})),await h.click(t.getByRole(`button`,{name:`Cobalt`})),await g(()=>{let e=document.getElementById(`forgekit-theme-overrides`);m(e).not.toBeNull(),m(e?.textContent).toContain(`#3B82F6`)}),await m(t.getByText(`forgekit-slate-cobalt-preset.ts`)).toBeInTheDocument(),await h.click(t.getByRole(`tab`,{name:/CSS Variables/i})),await m(t.getByText(`forgekit-slate-cobalt.css`)).toBeInTheDocument(),await h.click(t.getByRole(`tab`,{name:/W3C DTCG/i})),await m(t.getByText(`forgekit-slate-cobalt.tokens.json`)).toBeInTheDocument(),await h.click(t.getByRole(`button`,{name:/Reset theme to Obsidian defaults/i})),await m(t.getByText(`forgekit-obsidian-emerald.tokens.json`)).toBeInTheDocument()}},x=[`CustomizeAndExportTheme`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', { name: /Theme Builder & Exporter/i })
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: 'Slate' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Cobalt' }));

    await waitFor(() => {
      const styleEl = document.getElementById('forgekit-theme-overrides');
      expect(styleEl).not.toBeNull();
      expect(styleEl?.textContent).toContain('#3B82F6');
    });

    await expect(canvas.getByText('forgekit-slate-cobalt-preset.ts')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: /CSS Variables/i }));
    await expect(canvas.getByText('forgekit-slate-cobalt.css')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: /W3C DTCG/i }));
    await expect(canvas.getByText('forgekit-slate-cobalt.tokens.json')).toBeInTheDocument();

    await userEvent.click(
      canvas.getByRole('button', { name: /Reset theme to Obsidian defaults/i })
    );
    await expect(canvas.getByText('forgekit-obsidian-emerald.tokens.json')).toBeInTheDocument();
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as CustomizeAndExportTheme,x as __namedExportsOrder,y as default};