import{j as r}from"./iframe-inEJmTib.js";import{I as n}from"./InfoHint-Cm0DN2Ge.js";import"./preload-helper-Ct5FWWRu.js";import"./index-DS-NkDYw.js";import"./useTranslation-Bj959ZGr.js";import"./index-C9OjQscy.js";import"./Tooltip-DnCUvMQ0.js";import"./constants-9yujPFeR.js";import"./index-CFsdeW-6.js";import"./useRenderElement-DFIbsRud.js";import"./useStableCallback-CP_BVhOC.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./shadowDom-fd3sD13_.js";import"./constants-D6lGsx5r.js";import"./visuallyHidden-BI2aS7uD.js";import"./useBaseUiId-Br6sYel_.js";import"./useId-XrHb09gu.js";import"./store-z2y73Xxf.js";import"./FloatingRootStore-FVrGrZqg.js";import"./useOpenChangeComplete-B26_5XOv.js";import"./index-DH1B8o2_.js";import"./index-bJygAZVt.js";import"./useOnMount-CH9t5JSr.js";import"./addEventListener-C7Nm7Zds.js";import"./composite-BXPnQgwA.js";import"./useTimeout-BVtil0Ft.js";import"./useTransitionStatus-CtYzahEz.js";import"./useValueAsRef-DrtlwnUK.js";import"./safePolygon-CnELYcYA.js";import"./useFocus-DdR0hIYN.js";import"./usePositioner-CeXu0OTY.js";import"./DirectionContext-CkrIesPS.js";import"./info-BpaZpEHe.js";import"./createLucideIcon-BCHZqQL0.js";const{expect:s,userEvent:a,within:p}=__STORYBOOK_MODULE_TEST__,V={title:"Overlay/InfoHint",component:n,tags:["autodocs"],args:{content:"Numero di volte che è stata posta questa domanda",ariaLabel:"Informazioni su Occorrenze"},argTypes:{placement:{control:"select",options:["top","bottom","left","right"],table:{defaultValue:{summary:"top"}}},size:{control:"number"}},parameters:{controls:{expanded:!0},docs:{description:{component:'Small focusable "i" next to a label or column header. Explains it in a tooltip on hover or focus. Give it a specific `ariaLabel`.'}}}},e={render:o=>r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:["Occorrenze",r.jsx(n,{...o})]})},t={render:e.render,play:async({canvasElement:o})=>{const i=p(o);await a.tab(),await s(i.getByRole("button",{name:"Informazioni su Occorrenze"})).toHaveFocus(),await a.keyboard("{Escape}")}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => <span style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4
  }}>
      Occorrenze
      <InfoHint {...args} />
    </span>
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('button', {
      name: 'Informazioni su Occorrenze'
    })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
  }
}`,...t.parameters?.docs?.source}}};const Y=["Default","OpenOnFocus"];export{e as Default,t as OpenOnFocus,Y as __namedExportsOrder,V as default};
