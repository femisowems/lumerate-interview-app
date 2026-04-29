import{n as e}from"./chunk-DnJy8xQt.js";import{t}from"./jsx-runtime-BpX3lQ6F.js";import{n,t as r}from"./Button-ByI-90WZ.js";var i,a,o,s,c,l,u,d;e((()=>{n(),i=t(),{fn:a,userEvent:o}=__STORYBOOK_MODULE_TEST__,s={title:`Design System/Button`,component:r,tags:[`autodocs`],args:{children:`Primary action`,onClick:a()}},c={args:{variant:`primary`,size:`md`},play:async({canvasElement:e})=>{let t=e.querySelector(`button`);t&&await o.click(t)}},l={render:()=>{let e=a();return(0,i.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.75rem`},children:[(0,i.jsx)(r,{variant:`primary`,onClick:e,children:`Primary`}),(0,i.jsx)(r,{variant:`secondary`,onClick:e,children:`Secondary`}),(0,i.jsx)(r,{variant:`ghost`,onClick:e,children:`Ghost`}),(0,i.jsx)(r,{variant:`danger`,onClick:e,children:`Danger`})]})},play:async({canvasElement:e})=>{let t=e.querySelectorAll(`button`);for(let e of t)await o.click(e)}},u={args:{loading:!0,children:`Saving changes`}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    size: 'md'
  },
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      await userEvent.click(button);
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    const handleClick = fn();
    return <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.75rem'
    }}>
        <Button variant="primary" onClick={handleClick}>
          Primary
        </Button>
        <Button variant="secondary" onClick={handleClick}>
          Secondary
        </Button>
        <Button variant="ghost" onClick={handleClick}>
          Ghost
        </Button>
        <Button variant="danger" onClick={handleClick}>
          Danger
        </Button>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const buttons = canvasElement.querySelectorAll('button');
    for (const button of buttons) {
      await userEvent.click(button);
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    children: 'Saving changes'
  }
}`,...u.parameters?.docs?.source}}},d=[`Playground`,`Variants`,`Loading`]}))();export{u as Loading,c as Playground,l as Variants,d as __namedExportsOrder,s as default};