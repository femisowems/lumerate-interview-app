import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{S as n}from"./iframe-CIabZvHJ.js";import{t as r}from"./jsx-runtime-BpX3lQ6F.js";import{n as i,t as a}from"./Button-ByI-90WZ.js";import{n as o,t as s}from"./Modal-BSbDF5t0.js";function c({onClose:e}){let[t,n]=(0,u.useState)(!1);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{onClick:()=>n(!0),children:`Open modal`}),(0,d.jsx)(s,{open:t,title:`Company detail`,description:`Accessible portal-based dialog`,onClose:()=>{e(),n(!1)},footer:(0,d.jsx)(a,{variant:`secondary`,onClick:()=>n(!1),children:`Close`}),children:(0,d.jsx)(`p`,{children:`This modal traps focus, closes on escape, and renders outside the app root so it stays above the dashboard.`})})]})}function l({onClose:e}){let[t,n]=(0,u.useState)(!1);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{onClick:()=>n(!0),children:`Open video modal`}),(0,d.jsx)(s,{open:t,title:`Product walkthrough`,description:`A lightweight example of video playback inside the modal component.`,size:`xl`,onClose:()=>{e(),n(!1)},footer:(0,d.jsx)(a,{variant:`secondary`,onClick:()=>n(!1),children:`Close`}),children:(0,d.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,d.jsx)(`div`,{style:{borderRadius:`0.875rem`,overflow:`hidden`,border:`1px solid var(--ds-color-border-subtle)`,background:`var(--ds-color-surface-muted)`},children:(0,d.jsxs)(`video`,{controls:!0,playsInline:!0,preload:`metadata`,style:{display:`block`,width:`100%`,aspectRatio:`16 / 9`,background:`#111111`},children:[(0,d.jsx)(`source`,{src:`https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4`,type:`video/mp4`}),`Sorry, your browser does not support embedded video.`]})}),(0,d.jsx)(`p`,{style:{margin:0},children:`Use this pattern when the modal needs to focus attention on a walkthrough, demo, or announcement video.`})]})})]})}var u,d,f,p,m,h,g,_,v,y;t((()=>{u=e(n(),1),i(),o(),d=r(),{fn:f,userEvent:p}=__STORYBOOK_MODULE_TEST__,m={title:`Design System/Modal`,component:s,tags:[`autodocs`],args:{onClose:f()}},h={render:e=>(0,d.jsx)(c,{onClose:e.onClose??f()}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`);if(!t)return;await p.click(t);let n=e.querySelector(`[aria-label="Close dialog"]`);n&&await p.click(n)}},g={render:e=>(0,d.jsx)(l,{onClose:e.onClose??f()}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`);if(!t)return;await p.click(t);let n=e.querySelector(`[aria-label="Close dialog"]`);n&&await p.click(n)}},_={render:()=>(0,d.jsx)(c,{onClose:f()}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`);if(!t)return;await p.click(t);let n=e.querySelector(`[role="dialog"]`)?.parentElement;n&&await p.click(n)}},v={render:()=>(0,d.jsx)(c,{onClose:f()}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`);t&&(await p.click(t),await p.keyboard(`{Escape}`))}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledModalStory onClose={args.onClose ?? fn()} />,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector('button');
    if (!button) {
      return;
    }
    await userEvent.click(button);
    const closeButton = canvasElement.querySelector('[aria-label="Close dialog"]');
    if (closeButton) {
      await userEvent.click(closeButton);
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <VideoModalStory onClose={args.onClose ?? fn()} />,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector('button');
    if (!button) {
      return;
    }
    await userEvent.click(button);
    const closeButton = canvasElement.querySelector('[aria-label="Close dialog"]');
    if (closeButton) {
      await userEvent.click(closeButton);
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledModalStory onClose={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector('button');
    if (!button) {
      return;
    }
    await userEvent.click(button);
    const overlay = canvasElement.querySelector('[role="dialog"]')?.parentElement;
    if (overlay) {
      await userEvent.click(overlay);
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledModalStory onClose={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector('button');
    if (!button) {
      return;
    }
    await userEvent.click(button);
    await userEvent.keyboard('{Escape}');
  }
}`,...v.parameters?.docs?.source}}},y=[`Controlled`,`Video`,`OverlayClose`,`EscapeClose`]}))();export{h as Controlled,v as EscapeClose,_ as OverlayClose,g as Video,y as __namedExportsOrder,m as default};