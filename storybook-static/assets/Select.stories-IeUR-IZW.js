import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{S as n}from"./iframe-CIabZvHJ.js";import{t as r}from"./jsx-runtime-BpX3lQ6F.js";import{n as i,t as a}from"./Select-Br3XKn6T.js";function o(){let[e,t]=(0,s.useState)(`fintech`);return(0,c.jsx)(`div`,{style:{maxWidth:`28rem`},children:(0,c.jsx)(a,{label:`Industry`,value:e,onValueChange:t,options:d,searchable:!0})})}var s,c,l,u,d,f,p,m,h,g,_;t((()=>{s=e(n(),1),i(),c=r(),{fn:l,userEvent:u}=__STORYBOOK_MODULE_TEST__,d=[{value:`healthcare`,label:`Healthcare`,description:`High-volume regulated accounts`},{value:`fintech`,label:`Fintech`,description:`Payments and banking workflows`},{value:`ai`,label:`AI Software`,description:`Automation and forecasting tools`},{value:`logistics`,label:`Logistics`,description:`Supply chain and operations`},{value:`enterprise-risk-and-compliance`,label:`Enterprise Risk and Compliance Strategy`,description:`A deliberately long label to exercise truncation and popover behavior`}],f={title:`Design System/Select`,component:a,tags:[`autodocs`],args:{label:`Industry`,placeholder:`Choose an industry`,options:d,searchable:!0,onValueChange:l()}},p={},p.play=async({canvasElement:e})=>{let t=e.querySelector(`[role="combobox"]`);if(!t)return;await u.click(t);let n=e.querySelector(`[role="option"]`);n&&await u.click(n)},m={render:()=>(0,c.jsx)(o,{}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="combobox"]`);if(!t)return;await u.click(t);let n=e.querySelector(`input[type="search"]`);n&&await u.type(n,`log`);let r=e.querySelector(`[role="option"]`);r&&await u.click(r)}},h={args:{label:`Industry`,placeholder:`Choose an industry`,options:d,value:`enterprise-risk-and-compliance`}},g={args:{label:`Industry`,placeholder:`Choose an industry`,options:d,searchable:!0,defaultValue:`healthcare`},play:async({canvasElement:e})=>{let t=e.querySelector(`[role="combobox"]`);if(!t)return;await u.click(t);let n=e.querySelector(`input[type="search"]`);n&&(await u.clear(n),await u.type(n,`zzzzzz`))}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledSelectStory />,
  play: async ({
    canvasElement
  }) => {
    const trigger = canvasElement.querySelector('[role="combobox"]') as HTMLButtonElement | null;
    if (!trigger) {
      return;
    }
    await userEvent.click(trigger);
    const search = canvasElement.querySelector('input[type="search"]') as HTMLInputElement | null;
    if (search) {
      await userEvent.type(search, 'log');
    }
    const option = canvasElement.querySelector('[role="option"]') as HTMLButtonElement | null;
    if (option) {
      await userEvent.click(option);
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Industry',
    placeholder: 'Choose an industry',
    options,
    value: 'enterprise-risk-and-compliance'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Industry',
    placeholder: 'Choose an industry',
    options,
    searchable: true,
    defaultValue: 'healthcare'
  },
  play: async ({
    canvasElement
  }) => {
    const trigger = canvasElement.querySelector('[role="combobox"]') as HTMLButtonElement | null;
    if (!trigger) {
      return;
    }
    await userEvent.click(trigger);
    const search = canvasElement.querySelector('input[type="search"]') as HTMLInputElement | null;
    if (search) {
      await userEvent.clear(search);
      await userEvent.type(search, 'zzzzzz');
    }
  }
}`,...g.parameters?.docs?.source}}},_=[`Playground`,`Controlled`,`LongLabels`,`NoResults`]}))();export{m as Controlled,h as LongLabels,g as NoResults,p as Playground,_ as __namedExportsOrder,f as default};