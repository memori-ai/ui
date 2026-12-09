import{j as r,r as f}from"./iframe-BtRoQTMA.js";import{A as x}from"./Autocomplete-CbmZeS_A.js";import{W as S,I as O}from"./wrench-Cb2xgFul.js";import"./preload-helper-Ct5FWWRu.js";import"./index-D0JG2jTq.js";import"./useStableId-BOIASgbb.js";import"./chevron-down-DMvz0_oq.js";import"./createLucideIcon-HEKz_B5G.js";import"./ComboboxItem-kK1je7SB.js";import"./useRenderElement-BCHZ9LFM.js";import"./useControlled-Cv_I6uWC.js";import"./useStableCallback-WZScuklK.js";import"./resolveValueLabel-Di3eOCQQ.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./useId-Dicd6RQC.js";import"./FloatingRootStore-DG25_A-P.js";import"./useOpenChangeComplete-PWBdbc9O.js";import"./index-Ax6ewg9k.js";import"./index-BQOFEZSi.js";import"./useOnMount-BCIcCPVQ.js";import"./addEventListener-C7Nm7Zds.js";import"./constants-Duuf3wv9.js";import"./index-CtguwfyV.js";import"./shadowDom-fd3sD13_.js";import"./constants-D6lGsx5r.js";import"./visuallyHidden-BI2aS7uD.js";import"./composite-BXPnQgwA.js";import"./useBaseUiId-BCRDNnbO.js";import"./useTimeout-DvYIImCE.js";import"./useTransitionStatus-BXa-6pah.js";import"./serializeValue-B8e3iXO-.js";import"./useValueAsRef-DzGOEF6l.js";import"./getHighlightReason-BW6TsnsN.js";import"./useSetFieldFocused-DhP2DSB9.js";import"./stringifyLocale-BMPUsiav.js";import"./useAnchoredPopupScrollLock-B5BUun3l.js";import"./useValueChanged-DdDAGI4C.js";import"./InternalBackdrop-7tFTdBQn.js";import"./DirectionContext-CTG7G547.js";import"./useListNavigation-icBwmn5U.js";import"./useCompositeListItem-DkNhFUn6.js";import"./inertValue-Ctkezldw.js";import"./usePositioner-N6LouCJw.js";import"./useButton-CEwHXnbu.js";import"./ComboboxEmpty-ygXVDRpT.js";const Ae={title:"Form/Autocomplete",component:x,tags:["autodocs"],parameters:{docs:{description:{component:"A text field with optional suggestions, built on `@base-ui/react/autocomplete`. Free-form input is supported; the list filters as you type. Keyboard navigation and ARIA follow the WAI-ARIA combobox pattern (WCAG 2.1 AA+). **When users must pick exactly one option from a fixed set** (and arbitrary text is not allowed), prefer **Combobox** instead—see Base UI guidance."}}},argTypes:{onChange:{action:"changed"},disabled:{control:"boolean"},required:{control:"boolean"},loading:{control:"boolean"},clearable:{control:"boolean"},placeholder:{control:"text"},mode:{control:"select",options:["list","both","inline","none"]}}},e=[{value:"apple",label:"Apple"},{value:"banana",label:"Banana"},{value:"cherry",label:"Cherry"},{value:"date",label:"Date"},{value:"elderberry",label:"Elderberry"}],s={args:{label:"Favorite fruit",placeholder:"Type to search…",options:e}},l={args:{label:"Favorite fruit",placeholder:"Type to search…",defaultValue:"cherry",options:e}};function C(o){const[a,y]=f.useState(o.value??"");return r.jsx(x,{...o,value:a,onChange:(t,A)=>{y(t),o.onChange?.(t,A)}})}const n={render:o=>r.jsx(C,{...o}),args:{label:"Controlled",placeholder:"Type to search…",value:"banana",options:e}},w=[{groupLabel:"Mistral",options:[{value:"mistral-7b",label:"Mistral 7B"},{value:"mistral-nemo",label:"Mistral Nemo"}]},{groupLabel:"Other",options:[{value:"pixtral-12b",label:"Pixtral 12B"},{value:"llama-3-70b",label:"Llama 3 70B"}]}],i={args:{label:"Model",placeholder:"Search models…",options:w}},p={args:{label:"Async (loading state)",placeholder:"Search…",options:e,loading:!0,loadingText:"Loading suggestions…"}};function T(o){const[a,y]=f.useState(!0),[t,A]=f.useState([]);return f.useEffect(()=>{const v=window.setTimeout(()=>{A(e),y(!1)},1200);return()=>window.clearTimeout(v)},[]),r.jsx(x,{...o,options:t,loading:a,emptyText:a?"Loading…":"No results"})}const c={render:o=>r.jsx(T,{...o}),args:{label:"Async load",placeholder:"Wait for options…"}},d={args:{label:"Clearable",placeholder:"Type something…",options:e,clearable:!0,defaultValue:"Apple"}},m={args:{label:"Mode: inline",placeholder:"Arrow down to preview",options:e,mode:"inline"}},u={args:{label:"Mode: both",placeholder:"Filter + inline completion",options:e,mode:"both"}},M=[{value:"mistral-7b",label:"Mistral 7B"},{value:"pixtral-12b",label:"Pixtral 12B",icons:[r.jsx(S,{size:14},"w"),r.jsx(O,{size:14},"i")]},{value:"mistral-small",label:"Mistral Small",icon:r.jsx(S,{size:14})}],b={args:{label:"Options with icons",placeholder:"Search…",options:M}},g={args:{label:"Disabled",placeholder:"Cannot edit",options:e,disabled:!0,defaultValue:"Apple"}},h={args:{label:"Required field",placeholder:"Type to search…",options:e,required:!0}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Favorite fruit',
    placeholder: 'Type to search…',
    options: flatOptions
  }
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Favorite fruit',
    placeholder: 'Type to search…',
    defaultValue: 'cherry',
    options: flatOptions
  }
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledAutocomplete {...args} />,
  args: {
    label: 'Controlled',
    placeholder: 'Type to search…',
    value: 'banana',
    options: flatOptions
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Model',
    placeholder: 'Search models…',
    options: groupedOptions
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Async (loading state)',
    placeholder: 'Search…',
    options: flatOptions,
    loading: true,
    loadingText: 'Loading suggestions…'
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <LoadingAsyncStory {...args} />,
  args: {
    label: 'Async load',
    placeholder: 'Wait for options…'
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Clearable',
    placeholder: 'Type something…',
    options: flatOptions,
    clearable: true,
    defaultValue: 'Apple'
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mode: inline',
    placeholder: 'Arrow down to preview',
    options: flatOptions,
    mode: 'inline'
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mode: both',
    placeholder: 'Filter + inline completion',
    options: flatOptions,
    mode: 'both'
  }
}`,...u.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Options with icons',
    placeholder: 'Search…',
    options: optionsWithIcons
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled',
    placeholder: 'Cannot edit',
    options: flatOptions,
    disabled: true,
    defaultValue: 'Apple'
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Required field',
    placeholder: 'Type to search…',
    options: flatOptions,
    required: true
  }
}`,...h.parameters?.docs?.source}}};const xe=["Default","WithDefaultValue","Controlled","Grouped","Loading","AsyncSimulated","Clearable","ModeInline","ModeBoth","WithOptionIcons","Disabled","Required"];export{c as AsyncSimulated,d as Clearable,n as Controlled,s as Default,g as Disabled,i as Grouped,p as Loading,u as ModeBoth,m as ModeInline,h as Required,l as WithDefaultValue,b as WithOptionIcons,xe as __namedExportsOrder,Ae as default};
