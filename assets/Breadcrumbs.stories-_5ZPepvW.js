import{j as a}from"./iframe-c5UdX1Pj.js";import{B as s}from"./Breadcrumbs-Cvwudjj8.js";import{A as i}from"./Avatar-B_-bQncn.js";import"./preload-helper-Ct5FWWRu.js";import"./index-CLZI3xJ-.js";import"./useTranslation-DhEV1DAc.js";import"./index-B8EKg_1Z.js";import"./chevron-right-CJ5hYBZM.js";import"./createLucideIcon-D57-Hf2n.js";import"./useRenderElement-BeyFi28g.js";import"./useStableCallback-BRxBzVqg.js";import"./useOpenChangeComplete-ClaS8Bjn.js";import"./index-JmHSxP1A.js";import"./index-10e40EN2.js";import"./useOnMount-pz0x-7mx.js";import"./useTransitionStatus-COIFZ3a-.js";import"./useTimeout-DPROZaHJ.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,z={title:"Azioni e navigazione/Breadcrumbs",component:s,tags:["autodocs"],args:{items:[{label:"I miei agenti",href:"#agents"},{label:"Supporto Clienti",href:"#agent"},{label:"Conoscenza"},{label:"Contenuti"}]},argTypes:{items:{control:"object"},separator:{control:!1},ariaLabel:{control:"text"}},parameters:{controls:{expanded:!0},docs:{description:{component:"Path from the root to the current page. Items with `href` render links, items with only `onClick` render link-styled buttons, items with neither are plain text. The last item is the current page."}}}},e={},t={args:{items:[{label:"I miei agenti",onClick:o()},{label:"Supporto Clienti",onClick:o(),icon:a.jsx(i,{initials:"SC",size:20,shape:"square"})},{label:"Impostazioni"}]}},r={args:{separator:"/"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
