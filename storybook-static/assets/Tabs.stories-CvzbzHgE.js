import{n as e}from"./chunk-DnJy8xQt.js";import{t}from"./jsx-runtime-BpX3lQ6F.js";import{n,t as r}from"./Tabs-DDaFJDAZ.js";import{n as i,t as a}from"./Badge-BFh2Q8_a.js";function o({onValueChange:e}){return(0,s.jsxs)(r,{defaultValue:`overview`,onValueChange:t=>{e(t)},"aria-label":`Guiding principles tabs`,children:[(0,s.jsxs)(r.List,{children:[(0,s.jsx)(r.Trigger,{value:`overview`,children:`Overview`}),(0,s.jsx)(r.Trigger,{value:`principles`,children:`Principles`}),(0,s.jsx)(r.Trigger,{value:`metrics`,children:`Metrics`})]}),(0,s.jsx)(r.Panel,{value:`overview`,children:(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`0.75rem`,maxWidth:`42rem`},children:[(0,s.jsx)(a,{tone:`primary`,children:`Editorial research`}),(0,s.jsx)(`h3`,{style:{margin:0},children:`A compact tab pattern for layered content.`}),(0,s.jsx)(`p`,{style:{margin:0},children:`Tabs work well when users need to switch between related views without losing the surrounding context.`})]})}),(0,s.jsx)(r.Panel,{value:`principles`,children:(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`0.75rem`,maxWidth:`42rem`},children:[(0,s.jsx)(`h3`,{style:{margin:0},children:`Focus the most important path first.`}),(0,s.jsx)(`p`,{style:{margin:0},children:`Keep the selected tab obvious, make keyboard navigation predictable, and let the content update in place.`})]})}),(0,s.jsx)(r.Panel,{value:`metrics`,children:(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`0.75rem`,maxWidth:`42rem`},children:[(0,s.jsx)(`h3`,{style:{margin:0},children:`Surface summary data where it matters.`}),(0,s.jsx)(`p`,{style:{margin:0},children:`This panel can show a compact summary, chart, or detail card depending on the product need.`})]})})]})}var s,c,l,u,d,f,p,m;e((()=>{i(),n(),s=t(),{fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u={title:`Design System/Tabs`,component:r,tags:[`autodocs`],args:{defaultValue:`overview`,onValueChange:c()}},d={render:e=>(0,s.jsx)(o,{onValueChange:e.onValueChange??c()}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="tab"]`);for(let e of t)await l.click(e)}},f={render:()=>(0,s.jsxs)(r,{defaultValue:`one`,orientation:`vertical`,"aria-label":`Vertical tabs`,children:[(0,s.jsxs)(r.List,{style:{display:`grid`,gap:`0.5rem`,borderBottom:0,borderRight:`1px solid var(--ds-color-border-subtle)`},children:[(0,s.jsx)(r.Trigger,{value:`one`,children:`One`}),(0,s.jsx)(r.Trigger,{value:`two`,children:`Two`}),(0,s.jsx)(r.Trigger,{value:`three`,children:`Three`})]}),(0,s.jsx)(r.Panel,{value:`one`,children:`First panel`}),(0,s.jsx)(r.Panel,{value:`two`,children:`Second panel`}),(0,s.jsx)(r.Panel,{value:`three`,children:`Third panel`})]})},p={render:e=>(0,s.jsx)(o,{onValueChange:e.onValueChange??c()}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="tab"]`)[0];t&&(await l.click(t),await l.keyboard(`{ArrowRight}`),await l.keyboard(`{ArrowRight}`),await l.keyboard(`{ArrowLeft}`),await l.keyboard(`{Home}`))}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <TabsDemo onValueChange={args.onValueChange ?? fn()} />,
  play: async ({
    canvasElement
  }) => {
    const tabs = canvasElement.querySelectorAll('[role="tab"]');
    for (const tab of tabs) {
      await userEvent.click(tab);
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="one" orientation="vertical" aria-label="Vertical tabs">
      <Tabs.List style={{
      display: 'grid',
      gap: '0.5rem',
      borderBottom: 0,
      borderRight: '1px solid var(--ds-color-border-subtle)'
    }}>
        <Tabs.Trigger value="one">One</Tabs.Trigger>
        <Tabs.Trigger value="two">Two</Tabs.Trigger>
        <Tabs.Trigger value="three">Three</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="one">First panel</Tabs.Panel>
      <Tabs.Panel value="two">Second panel</Tabs.Panel>
      <Tabs.Panel value="three">Third panel</Tabs.Panel>
    </Tabs>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <TabsDemo onValueChange={args.onValueChange ?? fn()} />,
  play: async ({
    canvasElement
  }) => {
    const tabs = canvasElement.querySelectorAll('[role="tab"]');
    const firstTab = tabs[0] as HTMLButtonElement | undefined;
    if (!firstTab) {
      return;
    }
    await userEvent.click(firstTab);
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowLeft}');
    await userEvent.keyboard('{Home}');
  }
}`,...p.parameters?.docs?.source}}},m=[`Playground`,`Vertical`,`KeyboardNavigation`]}))();export{p as KeyboardNavigation,d as Playground,f as Vertical,m as __namedExportsOrder,u as default};