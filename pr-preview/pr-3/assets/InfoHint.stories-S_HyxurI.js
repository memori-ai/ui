import{j as r}from"./iframe-YSzUGkQf.js";import{I as n}from"./InfoHint-DkKpqGg0.js";import"./preload-helper-Ct5FWWRu.js";import"./index-Coz-MwrM.js";import"./useTranslation-DrgDJfHL.js";import"./index-yBBobcuT.js";import"./Tooltip-B2RuPWs6.js";import"./constants-DJiZRvfW.js";import"./index-CrKpE0_5.js";import"./useRenderElement-DhzAbKyI.js";import"./useStableCallback-BAjJxOXG.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./shadowDom-fd3sD13_.js";import"./constants-D6lGsx5r.js";import"./visuallyHidden-BI2aS7uD.js";import"./useBaseUiId-gWg71oSh.js";import"./useId-rympuPXF.js";import"./store-kNtdWXC3.js";import"./FloatingRootStore-CxPPqdws.js";import"./useOpenChangeComplete-DcPnLp6d.js";import"./index-B5SbclnK.js";import"./index-BQ8HB6jU.js";import"./useOnMount-BBHDUQHF.js";import"./addEventListener-C7Nm7Zds.js";import"./composite-BXPnQgwA.js";import"./useTimeout-B4mk_RWa.js";import"./useTransitionStatus-1-5eoOL-.js";import"./useValueAsRef-BX6iQXPZ.js";import"./safePolygon-BmTWG5xr.js";import"./useFocus-CZ7SFVYF.js";import"./usePositioner-CngaVI-m.js";import"./DirectionContext--Kw2ReMX.js";import"./info-UZNxBOy5.js";import"./createLucideIcon-_QB5l8Uj.js";const{expect:s,userEvent:a,within:p}=__STORYBOOK_MODULE_TEST__,V={title:"Overlay/InfoHint",component:n,tags:["autodocs"],args:{content:"Numero di volte che è stata posta questa domanda",ariaLabel:"Informazioni su Occorrenze"},argTypes:{placement:{control:"select",options:["top","bottom","left","right"],table:{defaultValue:{summary:"top"}}},size:{control:"number"}},parameters:{controls:{expanded:!0},docs:{description:{component:'Small focusable "i" next to a label or column header. Explains it in a tooltip on hover or focus. Give it a specific `ariaLabel`.'}}}},e={render:o=>r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:["Occorrenze",r.jsx(n,{...o})]})},t={render:e.render,play:async({canvasElement:o})=>{const i=p(o);await a.tab(),await s(i.getByRole("button",{name:"Informazioni su Occorrenze"})).toHaveFocus(),await a.keyboard("{Escape}")}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
