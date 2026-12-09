import{j as e}from"./iframe-YSzUGkQf.js";import{C as a}from"./CopyField-oYvMpNnm.js";import{F as m}from"./Field-CYBkdtQ5.js";import"./preload-helper-Ct5FWWRu.js";import"./index-Coz-MwrM.js";import"./useTranslation-DrgDJfHL.js";import"./index-yBBobcuT.js";import"./Input-CTpzFqwJ.js";import"./FieldControl-DauyHiFX.js";import"./useStableCallback-BAjJxOXG.js";import"./useRenderElement-DhzAbKyI.js";import"./useTimeout-B4mk_RWa.js";import"./useOnMount-BBHDUQHF.js";import"./useSetFieldFocused-Bf7POuiP.js";import"./useBaseUiId-gWg71oSh.js";import"./useId-rympuPXF.js";import"./useValueChanged-CTqSvDGo.js";import"./Button-o1mkb8A_.js";import"./useButton-BI4BvRdb.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./loader-circle-DgGLxYQ-.js";import"./createLucideIcon-_QB5l8Uj.js";import"./check-DVQ-SgFd.js";import"./copy-B8EiVPb5.js";import"./useTransitionStatus-1-5eoOL-.js";import"./useOpenChangeComplete-DcPnLp6d.js";import"./index-B5SbclnK.js";import"./index-BQ8HB6jU.js";import"./shadowDom-fd3sD13_.js";import"./FieldItemContext-BqMu01Sa.js";const{fn:l}=__STORYBOOK_MODULE_TEST__,U={title:"Form/CopyField",component:a,tags:["autodocs"],args:{value:"a1b2c3d4-e5f6-7890-abcd-ef1234567890",onCopy:l()},argTypes:{size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},secret:{control:"boolean"},showCopyText:{control:"boolean"},disabled:{control:"boolean"},copyLabel:{control:"text"},copiedLabel:{control:"text"},ariaLabel:{control:"text"}},parameters:{controls:{expanded:!0},docs:{description:{component:"Read-only value with a copy button (IDs, tokens, webhook URLs). `secret` masks the value with a show/hide toggle; copy always copies the real value."}}}},r={render:o=>e.jsx("div",{style:{maxWidth:480},children:e.jsx(m,{label:"Memori ID",children:e.jsx(a,{...o})})})},s={args:{value:"sk_live_demo_0123456789abcdef",secret:!0},render:r.render},t={args:{showCopyText:!0},render:r.render},i={render:o=>e.jsxs("div",{style:{display:"grid",gap:12,maxWidth:480},children:[e.jsx(a,{...o,size:"sm",ariaLabel:"Memori ID (sm)"}),e.jsx(a,{...o,size:"md",ariaLabel:"Memori ID (md)"}),e.jsx(a,{...o,size:"lg",ariaLabel:"Memori ID (lg)"})]})},d={args:{disabled:!0},render:r.render};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
