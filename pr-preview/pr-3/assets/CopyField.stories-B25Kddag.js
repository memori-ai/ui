import{j as e}from"./iframe-BtRoQTMA.js";import{C as a}from"./CopyField-DEQlrIv2.js";import{F as m}from"./Field-BYc9vtUA.js";import"./preload-helper-Ct5FWWRu.js";import"./index-D0JG2jTq.js";import"./useTranslation-BJWAvDAB.js";import"./index-3i2HreBd.js";import"./Input-BQR9nI4p.js";import"./FieldControl-9it_UVfq.js";import"./useStableCallback-WZScuklK.js";import"./useRenderElement-BCHZ9LFM.js";import"./useTimeout-DvYIImCE.js";import"./useOnMount-BCIcCPVQ.js";import"./useSetFieldFocused-DhP2DSB9.js";import"./useBaseUiId-BCRDNnbO.js";import"./useId-Dicd6RQC.js";import"./useValueChanged-DdDAGI4C.js";import"./Button-C5p7hhKS.js";import"./useButton-CEwHXnbu.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./loader-circle-BcOcZFNa.js";import"./createLucideIcon-HEKz_B5G.js";import"./check-CeuyfTa6.js";import"./copy-Bcol13IH.js";import"./useTransitionStatus-BXa-6pah.js";import"./useOpenChangeComplete-PWBdbc9O.js";import"./index-Ax6ewg9k.js";import"./index-BQOFEZSi.js";import"./shadowDom-fd3sD13_.js";import"./FieldItemContext-5PGeb82m.js";const{fn:l}=__STORYBOOK_MODULE_TEST__,U={title:"Form/CopyField",component:a,tags:["autodocs"],args:{value:"a1b2c3d4-e5f6-7890-abcd-ef1234567890",onCopy:l()},argTypes:{size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},secret:{control:"boolean"},showCopyText:{control:"boolean"},disabled:{control:"boolean"},copyLabel:{control:"text"},copiedLabel:{control:"text"},ariaLabel:{control:"text"}},parameters:{controls:{expanded:!0},docs:{description:{component:"Read-only value with a copy button (IDs, tokens, webhook URLs). `secret` masks the value with a show/hide toggle; copy always copies the real value."}}}},r={render:o=>e.jsx("div",{style:{maxWidth:480},children:e.jsx(m,{label:"Memori ID",children:e.jsx(a,{...o})})})},s={args:{value:"sk_live_demo_0123456789abcdef",secret:!0},render:r.render},t={args:{showCopyText:!0},render:r.render},i={render:o=>e.jsxs("div",{style:{display:"grid",gap:12,maxWidth:480},children:[e.jsx(a,{...o,size:"sm",ariaLabel:"Memori ID (sm)"}),e.jsx(a,{...o,size:"md",ariaLabel:"Memori ID (md)"}),e.jsx(a,{...o,size:"lg",ariaLabel:"Memori ID (lg)"})]})},d={args:{disabled:!0},render:r.render};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    maxWidth: 480
  }}>
      <FieldGroup label="Memori ID">
        <CopyField {...args} />
      </FieldGroup>
    </div>
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'sk_live_demo_0123456789abcdef',
    secret: true
  },
  render: Default.render
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    showCopyText: true
  },
  render: Default.render
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'grid',
    gap: 12,
    maxWidth: 480
  }}>
      <CopyField {...args} size="sm" ariaLabel="Memori ID (sm)" />
      <CopyField {...args} size="md" ariaLabel="Memori ID (md)" />
      <CopyField {...args} size="lg" ariaLabel="Memori ID (lg)" />
    </div>
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: Default.render
}`,...d.parameters?.docs?.source}}};const B=["Default","Secret","WithText","AllSizes","Disabled"];export{i as AllSizes,r as Default,d as Disabled,s as Secret,t as WithText,B as __namedExportsOrder,U as default};
