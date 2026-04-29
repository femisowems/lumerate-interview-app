import{n as e}from"./chunk-DnJy8xQt.js";import{t}from"./jsx-runtime-BpX3lQ6F.js";import{n,t as r}from"./Input-D0xuYSJo.js";var i,a,o,s,c,l,u,d,f;e((()=>{n(),i=t(),{fn:a,userEvent:o}=__STORYBOOK_MODULE_TEST__,s={title:`Design System/Input`,component:r,tags:[`autodocs`],args:{label:`Company name`,placeholder:`Enter a company`,onChange:a()}},c={play:async({canvasElement:e})=>{let t=e.querySelector(`input`);t&&(await o.click(t),await o.type(t,`Lumerate`))}},l={render:()=>{let e=a();return(0,i.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`,maxWidth:`28rem`},children:[(0,i.jsx)(r,{label:`Search`,placeholder:`Search accounts`,helperText:`Search across all fields.`,onChange:e}),(0,i.jsx)(r,{label:`Invalid`,error:`This field is required`,placeholder:`Broken state`,onChange:e})]})},play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`),n=t[0],r=t[1];n&&(await o.click(n),await o.type(n,`research`)),r&&(await o.click(r),await o.type(r,`broken`))}},u={args:{label:`Disabled input`,placeholder:`Cannot edit this field`,disabled:!0}},d={args:{label:`Read-only input`,value:`Lumerate Research`,readOnly:!0}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = canvasElement.querySelector('input');
    if (!input) {
      return;
    }
    await userEvent.click(input);
    await userEvent.type(input, 'Lumerate');
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    const handleChange = fn();
    return <div style={{
      display: 'grid',
      gap: '1rem',
      maxWidth: '28rem'
    }}>
        <Input label="Search" placeholder="Search accounts" helperText="Search across all fields." onChange={handleChange} />
        <Input label="Invalid" error="This field is required" placeholder="Broken state" onChange={handleChange} />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const inputs = canvasElement.querySelectorAll('input');
    const firstInput = inputs[0];
    const secondInput = inputs[1];
    if (firstInput) {
      await userEvent.click(firstInput);
      await userEvent.type(firstInput, 'research');
    }
    if (secondInput) {
      await userEvent.click(secondInput);
      await userEvent.type(secondInput, 'broken');
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled input',
    placeholder: 'Cannot edit this field',
    disabled: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Read-only input',
    value: 'Lumerate Research',
    readOnly: true
  }
}`,...d.parameters?.docs?.source}}},f=[`Playground`,`States`,`Disabled`,`ReadOnly`]}))();export{u as Disabled,c as Playground,d as ReadOnly,l as States,f as __namedExportsOrder,s as default};