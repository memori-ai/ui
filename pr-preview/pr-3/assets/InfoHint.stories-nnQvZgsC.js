import{j as r}from"./iframe-BtRoQTMA.js";import{I as n}from"./InfoHint-aP2gmUNW.js";import"./preload-helper-Ct5FWWRu.js";import"./index-D0JG2jTq.js";import"./useTranslation-BJWAvDAB.js";import"./index-3i2HreBd.js";import"./Tooltip-CJsKHd2m.js";import"./constants-Duuf3wv9.js";import"./index-CtguwfyV.js";import"./useRenderElement-BCHZ9LFM.js";import"./useStableCallback-WZScuklK.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./shadowDom-fd3sD13_.js";import"./constants-D6lGsx5r.js";import"./visuallyHidden-BI2aS7uD.js";import"./useBaseUiId-BCRDNnbO.js";import"./useId-Dicd6RQC.js";import"./store-DvtH1FSz.js";import"./FloatingRootStore-DG25_A-P.js";import"./useOpenChangeComplete-PWBdbc9O.js";import"./index-Ax6ewg9k.js";import"./index-BQOFEZSi.js";import"./useOnMount-BCIcCPVQ.js";import"./addEventListener-C7Nm7Zds.js";import"./composite-BXPnQgwA.js";import"./useTimeout-DvYIImCE.js";import"./useTransitionStatus-BXa-6pah.js";import"./useValueAsRef-DzGOEF6l.js";import"./safePolygon-BqpWcukt.js";import"./useFocus-ewAD16Wf.js";import"./usePositioner-N6LouCJw.js";import"./DirectionContext-CTG7G547.js";import"./info-BYdcqmAV.js";import"./createLucideIcon-HEKz_B5G.js";const{expect:s,userEvent:a,within:p}=__STORYBOOK_MODULE_TEST__,V={title:"Overlay/InfoHint",component:n,tags:["autodocs"],args:{content:"Numero di volte che è stata posta questa domanda",ariaLabel:"Informazioni su Occorrenze"},argTypes:{placement:{control:"select",options:["top","bottom","left","right"],table:{defaultValue:{summary:"top"}}},size:{control:"number"}},parameters:{controls:{expanded:!0},docs:{description:{component:'Small focusable "i" next to a label or column header. Explains it in a tooltip on hover or focus. Give it a specific `ariaLabel`.'}}}},e={render:o=>r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:["Occorrenze",r.jsx(n,{...o})]})},t={render:e.render,play:async({canvasElement:o})=>{const i=p(o);await a.tab(),await s(i.getByRole("button",{name:"Informazioni su Occorrenze"})).toHaveFocus(),await a.keyboard("{Escape}")}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
