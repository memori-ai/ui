import{j as e,r as m}from"./iframe-inEJmTib.js";import{S as t}from"./Switch-h9JlFHNQ.js";import{a as n}from"./Field-BNH4ULcX.js";import"./preload-helper-Ct5FWWRu.js";import"./index-DS-NkDYw.js";import"./useStableId-DLOh3Egf.js";import"./useControlled-DXGBbkwm.js";import"./useRenderElement-DFIbsRud.js";import"./useStableCallback-CP_BVhOC.js";import"./visuallyHidden-BI2aS7uD.js";import"./useBaseUiId-Br6sYel_.js";import"./useId-XrHb09gu.js";import"./useSetFieldFocused-CkJ-kGOW.js";import"./useButton-COHsys7E.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./useAriaLabelledBy-BIp3SeG6.js";import"./useValueChanged-B2fBRIui.js";import"./useTransitionStatus-CtYzahEz.js";import"./useOpenChangeComplete-B26_5XOv.js";import"./index-DH1B8o2_.js";import"./index-bJygAZVt.js";import"./useOnMount-CH9t5JSr.js";import"./useTimeout-BVtil0Ft.js";import"./shadowDom-fd3sD13_.js";import"./FieldItemContext-pCDxK1Oa.js";const{fn:h}=__STORYBOOK_MODULE_TEST__,W={title:"Form/Switch",component:t,tags:["autodocs"],argTypes:{label:{control:"text",description:"Visible label rendered next to the switch"},checked:{control:"boolean",description:"If true, the switch is on (controlled)"},defaultChecked:{control:"boolean",description:"The initial on state (uncontrolled)"},disabled:{control:"boolean",description:"If true, the switch is disabled"},size:{control:"select",options:["sm","md"],description:"Switch size",table:{defaultValue:{summary:"md"}}},name:{control:"text",description:"The name of the hidden input"},onCheckedChange:{description:"Callback fired when the switch is toggled"}},args:{onCheckedChange:h()},parameters:{controls:{expanded:!0},docs:{description:{component:"An accessible on/off toggle built with @base-ui Switch. Use for settings that apply immediately; use Checkbox for choices submitted with a form."}}}},o={args:{label:"Enable notifications"}},i={render:r=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[e.jsx(t,{...r,size:"sm",label:"Small"}),e.jsx(t,{...r,size:"md",label:"Medium"})]})},l={render:r=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[e.jsx(t,{...r,label:"Off"}),e.jsx(t,{...r,label:"On",defaultChecked:!0}),e.jsx(t,{...r,label:"Disabled off",disabled:!0}),e.jsx(t,{...r,label:"Disabled on",defaultChecked:!0,disabled:!0})]})},a={args:{"aria-label":"Dark mode"}},c={render:r=>{const[d,p]=m.useState(!1);return e.jsx(t,{...r,label:d?"On":"Off",checked:d,onCheckedChange:p})}},s={render:r=>e.jsxs(n.Root,{children:[e.jsx(n.Label,{children:"Auto-save"}),e.jsx(t,{...r}),e.jsx(n.Description,{children:"Changes are saved as you type."})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable notifications'
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  }}>
      <Switch {...args} size="sm" label="Small" />
      <Switch {...args} size="md" label="Medium" />
    </div>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  }}>
      <Switch {...args} label="Off" />
      <Switch {...args} label="On" defaultChecked />
      <Switch {...args} label="Disabled off" disabled />
      <Switch {...args} label="Disabled on" defaultChecked disabled />
    </div>
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Dark mode'
  }
}`,...a.parameters?.docs?.source},description:{story:"Without a visible label an `aria-label` is required.",...a.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Switch {...args} label={checked ? 'On' : 'Off'} checked={checked} onCheckedChange={setChecked} />;
  }
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <Field.Root>
      <Field.Label>Auto-save</Field.Label>
      <Switch {...args} />
      <Field.Description>Changes are saved as you type.</Field.Description>
    </Field.Root>
}`,...s.parameters?.docs?.source},description:{story:"Inside `Field.Root`, `Field.Label` and `Field.Description` are wired to the switch automatically.",...s.parameters?.docs?.description}}};const U=["Default","AllVariants","States","WithoutLabel","Controlled","InField"];export{i as AllVariants,c as Controlled,o as Default,s as InField,l as States,a as WithoutLabel,U as __namedExportsOrder,W as default};
