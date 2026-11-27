import{j as r}from"./iframe-c5UdX1Pj.js";import{I as n}from"./InfoHint-9iq70NLD.js";import"./preload-helper-Ct5FWWRu.js";import"./index-CLZI3xJ-.js";import"./useTranslation-DhEV1DAc.js";import"./index-B8EKg_1Z.js";import"./Tooltip-DFp-6wlK.js";import"./constants-CJLgNRTs.js";import"./index-CtWwucNo.js";import"./useRenderElement-BeyFi28g.js";import"./useStableCallback-BRxBzVqg.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./shadowDom-fd3sD13_.js";import"./constants-D6lGsx5r.js";import"./visuallyHidden-BI2aS7uD.js";import"./useBaseUiId-X8Bu76rj.js";import"./useId-Bj6VzcV9.js";import"./store-NOpQPFkv.js";import"./FloatingRootStore-L2hu97gY.js";import"./useOpenChangeComplete-ClaS8Bjn.js";import"./index-JmHSxP1A.js";import"./index-10e40EN2.js";import"./useOnMount-pz0x-7mx.js";import"./addEventListener-C7Nm7Zds.js";import"./composite-BXPnQgwA.js";import"./useTimeout-DPROZaHJ.js";import"./useTransitionStatus-COIFZ3a-.js";import"./useValueAsRef-BHaXLTve.js";import"./safePolygon-D-p6Sm-u.js";import"./useFocus-R-cwv6se.js";import"./usePositioner-CrIq0Anm.js";import"./DirectionContext-l49erzLw.js";import"./info-DDSpY-bH.js";import"./createLucideIcon-D57-Hf2n.js";const{expect:s,userEvent:a,within:p}=__STORYBOOK_MODULE_TEST__,V={title:"Overlay/InfoHint",component:n,tags:["autodocs"],args:{content:"Numero di volte che è stata posta questa domanda",ariaLabel:"Informazioni su Occorrenze"},argTypes:{placement:{control:"select",options:["top","bottom","left","right"],table:{defaultValue:{summary:"top"}}},size:{control:"number"}},parameters:{controls:{expanded:!0},docs:{description:{component:'Small focusable "i" next to a label or column header. Explains it in a tooltip on hover or focus. Give it a specific `ariaLabel`.'}}}},e={render:o=>r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:["Occorrenze",r.jsx(n,{...o})]})},t={render:e.render,play:async({canvasElement:o})=>{const i=p(o);await a.tab(),await s(i.getByRole("button",{name:"Informazioni su Occorrenze"})).toHaveFocus(),await a.keyboard("{Escape}")}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
