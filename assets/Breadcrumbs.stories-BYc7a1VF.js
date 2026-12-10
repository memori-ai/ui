import{j as a}from"./iframe-BtRoQTMA.js";import{B as s}from"./Breadcrumbs-B7OOOJXG.js";import{A as i}from"./Avatar-8I0N53v7.js";import"./preload-helper-Ct5FWWRu.js";import"./index-D0JG2jTq.js";import"./useTranslation-BJWAvDAB.js";import"./index-3i2HreBd.js";import"./chevron-right-CNK96u-f.js";import"./createLucideIcon-HEKz_B5G.js";import"./useRenderElement-BCHZ9LFM.js";import"./useStableCallback-WZScuklK.js";import"./useOpenChangeComplete-PWBdbc9O.js";import"./index-Ax6ewg9k.js";import"./index-BQOFEZSi.js";import"./useOnMount-BCIcCPVQ.js";import"./useTransitionStatus-BXa-6pah.js";import"./useTimeout-DvYIImCE.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,z={title:"Azioni e navigazione/Breadcrumbs",component:s,tags:["autodocs"],args:{items:[{label:"I miei agenti",href:"#agents"},{label:"Supporto Clienti",href:"#agent"},{label:"Conoscenza"},{label:"Contenuti"}]},argTypes:{items:{control:"object"},separator:{control:!1},ariaLabel:{control:"text"}},parameters:{controls:{expanded:!0},docs:{description:{component:"Path from the root to the current page. Items with `href` render links, items with only `onClick` render link-styled buttons, items with neither are plain text. The last item is the current page."}}}},e={},t={args:{items:[{label:"I miei agenti",onClick:o()},{label:"Supporto Clienti",onClick:o(),icon:a.jsx(i,{initials:"SC",size:20,shape:"square"})},{label:"Impostazioni"}]}},r={args:{separator:"/"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: 'I miei agenti',
      onClick: fn()
    }, {
      label: 'Supporto Clienti',
      onClick: fn(),
      icon: <Avatar initials="SC" size={20} shape="square" />
    }, {
      label: 'Impostazioni'
    }]
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    separator: '/'
  }
}`,...r.parameters?.docs?.source}}};const A=["Default","WithIconsAndRouting","CustomSeparator"];export{r as CustomSeparator,e as Default,t as WithIconsAndRouting,A as __namedExportsOrder,z as default};
