import{j as e}from"./iframe-inEJmTib.js";import{T as o}from"./Textarea-D4cOVh3p.js";import{F as l}from"./Field-BNH4ULcX.js";import"./preload-helper-Ct5FWWRu.js";import"./index-DS-NkDYw.js";import"./FieldControl-CgxYNxv5.js";import"./useStableCallback-CP_BVhOC.js";import"./useRenderElement-DFIbsRud.js";import"./useTimeout-BVtil0Ft.js";import"./useOnMount-CH9t5JSr.js";import"./useSetFieldFocused-CkJ-kGOW.js";import"./useBaseUiId-Br6sYel_.js";import"./useId-XrHb09gu.js";import"./useValueChanged-B2fBRIui.js";import"./useTransitionStatus-CtYzahEz.js";import"./useOpenChangeComplete-B26_5XOv.js";import"./index-DH1B8o2_.js";import"./index-bJygAZVt.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./shadowDom-fd3sD13_.js";import"./FieldItemContext-pCDxK1Oa.js";const{fn:n}=__STORYBOOK_MODULE_TEST__,I={title:"Form/Textarea",component:o,tags:["autodocs"],argTypes:{autosize:{control:"object",description:"Grow with the content. `true` or `{ minRows, maxRows }` to bound it"},error:{control:"boolean",description:"Invalid state (same style as Input error)"},disabled:{control:"boolean",description:"Whether the textarea is disabled"},placeholder:{control:"text",description:"Placeholder text"},rows:{control:"number",description:"Visible rows (native attribute)"},onChange:{description:"Native change handler"}},args:{onChange:n()},parameters:{controls:{expanded:!0},docs:{description:{component:"Multi-line text input with the same chrome as Input. Accepts every native `<textarea>` attribute; optional `autosize`. Works inside `Field` / `FieldGroup`."}}}},a={args:{placeholder:"Write a description...",rows:4}},s={render:r=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(o,{...r,placeholder:"Default",rows:3}),e.jsx(o,{...r,placeholder:"Error",defaultValue:"Invalid content",rows:3,error:!0}),e.jsx(o,{...r,placeholder:"Disabled",defaultValue:"Cannot edit",rows:3,disabled:!0})]})},t={args:{placeholder:"Type several lines...",autosize:{minRows:2,maxRows:6}}},i={render:r=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(l,{label:"Bio",helperText:"A few words about you.",children:e.jsx(o,{...r,rows:3})}),e.jsx(l,{label:"Bio",error:"This field is required.",invalid:!0,children:e.jsx(o,{...r,rows:3})})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Write a description...',
    rows: 4
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  }}>
      <Textarea {...args} placeholder="Default" rows={3} />
      <Textarea {...args} placeholder="Error" defaultValue="Invalid content" rows={3} error />
      <Textarea {...args} placeholder="Disabled" defaultValue="Cannot edit" rows={3} disabled />
    </div>
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Type several lines...',
    autosize: {
      minRows: 2,
      maxRows: 6
    }
  }
}`,...t.parameters?.docs?.source},description:{story:"Grows with the content between 2 and 6 rows, then scrolls.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  }}>
      <FieldGroup label="Bio" helperText="A few words about you.">
        <Textarea {...args} rows={3} />
      </FieldGroup>
      <FieldGroup label="Bio" error="This field is required." invalid>
        <Textarea {...args} rows={3} />
      </FieldGroup>
    </div>
}`,...i.parameters?.docs?.source}}};const z=["Default","States","Autosize","InField"];export{t as Autosize,a as Default,i as InField,s as States,z as __namedExportsOrder,I as default};
