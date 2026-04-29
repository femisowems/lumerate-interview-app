import{n as e}from"./chunk-DnJy8xQt.js";import{t}from"./jsx-runtime-BpX3lQ6F.js";import{n,t as r}from"./Carousel-DQspAaDo.js";function i({member:e}){return(0,s.jsxs)(`article`,{style:d,children:[(0,s.jsxs)(`div`,{style:f,children:[(0,s.jsx)(`div`,{style:{...p,background:e.background},"aria-hidden":`true`}),(0,s.jsx)(`div`,{style:{...h,background:e.background},"aria-hidden":`true`}),(0,s.jsx)(`div`,{style:{...m,background:e.accent},"aria-hidden":`true`})]}),(0,s.jsxs)(`div`,{style:g,children:[(0,s.jsx)(`h3`,{style:_,children:e.name}),(0,s.jsx)(`p`,{style:v,children:e.role})]})]})}function a({members:e}){return(0,s.jsx)(`section`,{style:y,"aria-label":`Team spotlight slide`,children:(0,s.jsx)(`div`,{style:u,children:e.map(e=>(0,s.jsx)(i,{member:e},e.name))})})}function o({onValueChange:e}){let t=c();return(0,s.jsxs)(`section`,{style:b,"aria-label":`Team showcase`,children:[(0,s.jsx)(r,{items:C,ariaLabel:`Team carousel`,onValueChange:e,showIndicators:!1,showStatus:!1}),(0,s.jsx)(`button`,{type:`button`,onClick:t,style:x,children:`View Team Page`})]})}var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;e((()=>{n(),s=t(),{fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u={display:`grid`,gridTemplateColumns:`repeat(3, minmax(0, 1fr))`,gap:`clamp(1rem, 2.5vw, 2.25rem)`,alignItems:`start`},d={position:`relative`,display:`grid`,gap:`0`},f={position:`relative`,minHeight:`31rem`,borderRadius:`1.15rem`,overflow:`hidden`,background:`#edf1f8`,boxShadow:`0 20px 44px rgba(11, 25, 61, 0.12)`},p={display:`block`,width:`100%`,height:`100%`},m={position:`absolute`,right:0,bottom:0,width:`45%`,height:`30%`},h={position:`absolute`,inset:`1.2rem`,borderRadius:`0.95rem`,opacity:.72,backgroundBlendMode:`screen`},g={position:`relative`,zIndex:1,margin:`-1.4rem 1.1rem 0`,padding:`1rem 1.25rem 1.1rem`,borderRadius:`0.85rem`,background:`#ffffff`,boxShadow:`0 14px 30px rgba(11, 25, 61, 0.12)`,textAlign:`center`},_={margin:0,color:`var(--ds-color-text-primary)`,fontSize:`1.05rem`,fontWeight:700},v={margin:`0.35rem 0 0`,color:`var(--ds-color-text-secondary)`,fontSize:`0.94rem`,lineHeight:1.45},y={display:`grid`,gap:`2rem`},b={display:`grid`,gap:`2.5rem`,justifyItems:`center`,padding:`0.5rem 0 0`},x={display:`inline-flex`,alignItems:`center`,justifyContent:`center`,minHeight:`2.85rem`,padding:`0 1.35rem`,border:0,borderRadius:`0.55rem`,background:`#f49a1e`,boxShadow:`0 8px 18px rgba(244, 154, 30, 0.26)`,color:`#ffffff`,fontSize:`0.98rem`,fontWeight:700,cursor:`pointer`},S=[{key:`team-page-1`,label:`Team page 1`,members:[{name:`Bernice Ebata`,role:`Data Manager`,background:`linear-gradient(180deg, #c7d8f0 0%, #eef4fb 52%, #0a2f63 100%)`,accent:`linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)`},{name:`Beth Adams`,role:`Chief Operating Officer`,background:`linear-gradient(180deg, #f8efe8 0%, #fff8f1 52%, #0a2f63 100%)`,accent:`linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)`},{name:`Byambaa Chimed`,role:`Data Focused Technical Lead`,background:`linear-gradient(180deg, #e4ebf6 0%, #f8fafc 52%, #0a2f63 100%)`,accent:`linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)`}]},{key:`team-page-2`,label:`Team page 2`,members:[{name:`Tristan La Rusic`,role:`Senior Software Developer`,background:`linear-gradient(180deg, #f0ece7 0%, #f9fbfd 52%, #0a2f63 100%)`,accent:`linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)`},{name:`Abhilash Kurup`,role:`Technical Team Lead`,background:`linear-gradient(180deg, #dfe4ec 0%, #f6f8fb 52%, #0a2f63 100%)`,accent:`linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)`},{name:`Alec De La Durantaye`,role:`Product Marketing Manager`,background:`linear-gradient(180deg, #e8eff7 0%, #fbfcfe 52%, #0a2f63 100%)`,accent:`linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)`}]}],C=S.map(e=>({key:e.key,label:e.label,content:(0,s.jsx)(a,{members:e.members})})),w={title:`Design System/Carousel`,component:r,tags:[`autodocs`],args:{items:C,ariaLabel:`Team carousel`,onValueChange:c()}},T={render:e=>(0,s.jsx)(o,{onValueChange:e.onValueChange??c()}),play:async({canvasElement:e})=>{let t=e.querySelector(`[aria-label="Previous slide"]`),n=e.querySelector(`[aria-label="Next slide"]`),r=e.querySelector(`button[type="button"]:not([aria-label])`);n&&await l.click(n),t&&await l.click(t),r&&await l.click(r)}},E={render:()=>(0,s.jsx)(r,{items:[C[0]],ariaLabel:`Single team slide`,showIndicators:!1,showStatus:!1,loop:!1})},D={render:()=>(0,s.jsx)(r,{items:C,ariaLabel:`Non looping team carousel`,loop:!1,showStatus:!1}),play:async({canvasElement:e})=>{let t=e.querySelector(`[aria-label="Next slide"]`),n=e.querySelector(`[aria-label="Previous slide"]`);t&&(await l.click(t),await l.click(t),await l.click(t)),n&&await l.click(n)}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <CarouselStory onValueChange={args.onValueChange ?? fn()} />,
  play: async ({
    canvasElement
  }) => {
    const previousButton = canvasElement.querySelector('[aria-label="Previous slide"]') as HTMLButtonElement | null;
    const nextButton = canvasElement.querySelector('[aria-label="Next slide"]') as HTMLButtonElement | null;
    const ctaButton = canvasElement.querySelector('button[type="button"]:not([aria-label])') as HTMLButtonElement | null;
    if (nextButton) {
      await userEvent.click(nextButton);
    }
    if (previousButton) {
      await userEvent.click(previousButton);
    }
    if (ctaButton) {
      await userEvent.click(ctaButton);
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <Carousel items={[teamSlides[0]]} ariaLabel="Single team slide" showIndicators={false} showStatus={false} loop={false} />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <Carousel items={teamSlides} ariaLabel="Non looping team carousel" loop={false} showStatus={false} />,
  play: async ({
    canvasElement
  }) => {
    const nextButton = canvasElement.querySelector('[aria-label="Next slide"]') as HTMLButtonElement | null;
    const previousButton = canvasElement.querySelector('[aria-label="Previous slide"]') as HTMLButtonElement | null;
    if (nextButton) {
      await userEvent.click(nextButton);
      await userEvent.click(nextButton);
      await userEvent.click(nextButton);
    }
    if (previousButton) {
      await userEvent.click(previousButton);
    }
  }
}`,...D.parameters?.docs?.source}}},O=[`Teams`,`SingleSlide`,`NonLooping`]}))();export{D as NonLooping,E as SingleSlide,T as Teams,O as __namedExportsOrder,w as default};