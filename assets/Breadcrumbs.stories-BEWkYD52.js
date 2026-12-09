import{j as a}from"./iframe-inEJmTib.js";import{B as s}from"./Breadcrumbs-CLPHn6GT.js";import{A as i}from"./Avatar-VwyjZRCl.js";import"./preload-helper-Ct5FWWRu.js";import"./index-DS-NkDYw.js";import"./useTranslation-Bj959ZGr.js";import"./index-C9OjQscy.js";import"./chevron-right-C0PmGy4N.js";import"./createLucideIcon-BCHZqQL0.js";import"./useRenderElement-DFIbsRud.js";import"./useStableCallback-CP_BVhOC.js";import"./useOpenChangeComplete-B26_5XOv.js";import"./index-DH1B8o2_.js";import"./index-bJygAZVt.js";import"./useOnMount-CH9t5JSr.js";import"./useTransitionStatus-CtYzahEz.js";import"./useTimeout-BVtil0Ft.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,z={title:"Azioni e navigazione/Breadcrumbs",component:s,tags:["autodocs"],args:{items:[{label:"I miei agenti",href:"#agents"},{label:"Supporto Clienti",href:"#agent"},{label:"Conoscenza"},{label:"Contenuti"}]},argTypes:{items:{control:"object"},separator:{control:!1},ariaLabel:{control:"text"}},parameters:{controls:{expanded:!0},docs:{description:{component:"Path from the root to the current page. Items with `href` render links, items with only `onClick` render link-styled buttons, items with neither are plain text. The last item is the current page."}}}},e={},t={args:{items:[{label:"I miei agenti",onClick:o()},{label:"Supporto Clienti",onClick:o(),icon:a.jsx(i,{initials:"SC",size:20,shape:"square"})},{label:"Impostazioni"}]}},r={args:{separator:"/"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
