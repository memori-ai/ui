import{j as e,r as l}from"./iframe-BtRoQTMA.js";import{F as v}from"./decorators-DEQTiL5V.js";import{D as s}from"./Drawer-DWpL-4yr.js";import{B as i}from"./Button-C5p7hhKS.js";import{S as j}from"./SelectBox-CuF763vx.js";import"./preload-helper-Ct5FWWRu.js";import"./index-D0JG2jTq.js";import"./useTranslation-BJWAvDAB.js";import"./index-3i2HreBd.js";import"./x-Bo-AGECl.js";import"./createLucideIcon-HEKz_B5G.js";import"./loader-circle-BcOcZFNa.js";import"./DialogRoot-Bd-qQRI-.js";import"./useRenderElement-BCHZ9LFM.js";import"./FloatingRootStore-DG25_A-P.js";import"./useOpenChangeComplete-PWBdbc9O.js";import"./useStableCallback-WZScuklK.js";import"./index-Ax6ewg9k.js";import"./index-BQOFEZSi.js";import"./useOnMount-BCIcCPVQ.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./addEventListener-C7Nm7Zds.js";import"./constants-Duuf3wv9.js";import"./index-CtguwfyV.js";import"./shadowDom-fd3sD13_.js";import"./constants-D6lGsx5r.js";import"./visuallyHidden-BI2aS7uD.js";import"./useId-Dicd6RQC.js";import"./composite-BXPnQgwA.js";import"./useBaseUiId-BCRDNnbO.js";import"./useTimeout-DvYIImCE.js";import"./useTransitionStatus-BXa-6pah.js";import"./useButton-CEwHXnbu.js";import"./composite-BCEvKwGi.js";import"./InternalBackdrop-7tFTdBQn.js";import"./useValueAsRef-DzGOEF6l.js";import"./inertValue-Ctkezldw.js";import"./store-DvtH1FSz.js";import"./chevron-down-DMvz0_oq.js";import"./check-CeuyfTa6.js";import"./resolveValueLabel-Di3eOCQQ.js";import"./serializeValue-B8e3iXO-.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cv_I6uWC.js";import"./useSetFieldFocused-DhP2DSB9.js";import"./useValueChanged-DdDAGI4C.js";import"./useAnchoredPopupScrollLock-B5BUun3l.js";import"./clamp-DyuOe9kr.js";import"./useListNavigation-icBwmn5U.js";import"./getPseudoElementBounds-Bu2B3eFK.js";import"./ItemIndicator-BMC7Pqi2.js";import"./useCompositeListItem-DkNhFUn6.js";import"./usePositioner-N6LouCJw.js";import"./DirectionContext-CTG7G547.js";import"./ToolbarRootContext-myRpg4_U.js";import"./CSPContext-BKfdBrI7.js";const{expect:S,fn:O,userEvent:b,within:y}=__STORYBOOK_MODULE_TEST__,ke={title:"Overlay/Drawer",component:s,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Side panel with portal. Pass `container` to clip inside a widget surface (see InFixedSurface)."}}},argTypes:{open:{control:"boolean",description:"Controlled open state"},anchor:{control:"select",options:["left","right","top","bottom"],description:"Edge the drawer emerges from"},size:{control:"select",options:["sm","md","lg"],description:"Width (left/right) or height (top/bottom)"},width:{control:"text",description:"Explicit size on the anchor axis. Overrides size. Example: 45rem or 55%"},widthMd:{control:"text"},widthLg:{control:"text"},loading:{control:"boolean",description:"Shows a loading state in the drawer body"},closable:{control:"boolean",description:"Whether the drawer can be closed via the close control"},title:{control:"text"},description:{control:"text"},theme:{control:"inline-radio",options:["light","dark"],description:"Theme stamped on the portal popup"},onOpenChange:{table:{disable:!0}},onClose:{table:{disable:!0}},container:{table:{disable:!0}},children:{control:!1},footer:{control:!1}},args:{title:"Drawer title",description:"Optional subtitle",anchor:"right",size:"md",closable:!0,loading:!1,onOpenChange:O(),onClose:O(),children:e.jsx("p",{children:"Drawer body content."})}};function p(t){const[r,o]=l.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{variant:"primary",onClick:()=>o(!0),children:"Open drawer"}),e.jsx(s,{...t,open:r,onOpenChange:(n,a)=>{t.onOpenChange?.(n,a),o(n)}})]})}const c={render:t=>e.jsx(p,{...t})},d={render:()=>e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:["sm","md","lg"].map(t=>e.jsx(p,{title:`Size ${t}`,size:t,anchor:"right",children:e.jsxs("p",{children:["Size ",t]})},t))})},m={render:()=>{const[t,r]=l.useState(!1),[o,n]=l.useState(!1),[a,g]=l.useState(!1),[C,B]=l.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(p,{title:"Loading",loading:!0,children:e.jsx("p",{children:"Spinner in body"})}),e.jsx(p,{title:"Not closable",closable:!1,children:e.jsx("p",{children:"Close control hidden"})}),e.jsx(p,{title:"Long content",children:Array.from({length:40},(R,D)=>e.jsxs("p",{children:["Row ",D+1]},D))})]}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(i,{onClick:()=>n(!0),children:"Left"}),e.jsx(i,{onClick:()=>r(!0),children:"Right"}),e.jsx(i,{onClick:()=>g(!0),children:"Top"}),e.jsx(i,{onClick:()=>B(!0),children:"Bottom"})]}),e.jsx(s,{open:o,onOpenChange:n,anchor:"left",title:"Left Drawer",children:"Left content"}),e.jsx(s,{open:t,onOpenChange:r,anchor:"right",title:"Right Drawer",children:"Right content"}),e.jsx(s,{open:a,onOpenChange:g,anchor:"top",title:"Top Drawer",children:"Top content"}),e.jsx(s,{open:C,onOpenChange:B,anchor:"bottom",title:"Bottom Drawer",children:"Bottom content"})]})}},w={render:t=>e.jsx(p,{...t}),args:{footer:e.jsxs(e.Fragment,{children:[e.jsx(i,{variant:"outline",children:"Cancel"}),e.jsx(i,{variant:"primary",children:"Submit"})]})}},u={parameters:{layout:"fullscreen"},render:t=>{const[r,o]=l.useState(!0);return e.jsx(v,{children:n=>e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>o(!0),children:"Open in surface"}),e.jsx(s,{...t,open:r,onOpenChange:o,container:n,title:"Clipped drawer",children:e.jsx("p",{children:"Portal target is the fixed-height surface, not document.body."})})]})})}},f={args:{open:!0,width:"45rem"}},h={args:{open:!0,title:"Model",children:e.jsx(j,{label:"Model",placeholder:"Choose a model",options:[{value:"gpt-4.1-mini",label:"GPT 4.1 mini"},{value:"gpt-4.1",label:"GPT 4.1"},{value:"claude",label:"Claude"}]})},play:async({canvasElement:t})=>{const r=y(t.ownerDocument.body);await b.click(await r.findByRole("combobox"));const o=await r.findByRole("listbox"),a=(await y(o).findByRole("option",{name:"GPT 4.1"})).getBoundingClientRect(),g=t.ownerDocument.elementFromPoint(a.left+a.width/2,a.top+a.height/2);await S(o.contains(g)).toBe(!0)}},x={render:t=>e.jsx(p,{...t}),play:async({canvasElement:t})=>{const r=y(t),o=y(t.ownerDocument.body);await b.click(r.getByRole("button",{name:/open drawer/i})),await S(await o.findByRole("dialog")).toBeInTheDocument(),await b.keyboard("{Escape}")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <DrawerPlayground {...args} />
}`,...c.parameters?.docs?.source},description:{story:"Happy path + controls.",...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap'
  }}>
      {(['sm', 'md', 'lg'] as const).map(size => <DrawerPlayground key={size} title={\`Size \${size}\`} size={size} anchor="right">
          <p>Size {size}</p>
        </DrawerPlayground>)}
    </div>
}`,...d.parameters?.docs?.source},description:{story:"Size matrix (no one-story-per-value).",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [openRight, setOpenRight] = useState(false);
    const [openLeft, setOpenLeft] = useState(false);
    const [openTop, setOpenTop] = useState(false);
    const [openBottom, setOpenBottom] = useState(false);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }}>
          <DrawerPlayground title="Loading" loading>
            <p>Spinner in body</p>
          </DrawerPlayground>
          <DrawerPlayground title="Not closable" closable={false}>
            <p>Close control hidden</p>
          </DrawerPlayground>
          <DrawerPlayground title="Long content">
            {Array.from({
            length: 40
          }, (_, i) => <p key={i}>Row {i + 1}</p>)}
          </DrawerPlayground>
        </div>
        <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }}>
          <Button onClick={() => setOpenLeft(true)}>Left</Button>
          <Button onClick={() => setOpenRight(true)}>Right</Button>
          <Button onClick={() => setOpenTop(true)}>Top</Button>
          <Button onClick={() => setOpenBottom(true)}>Bottom</Button>
        </div>
        <Drawer open={openLeft} onOpenChange={setOpenLeft} anchor="left" title="Left Drawer">
          Left content
        </Drawer>
        <Drawer open={openRight} onOpenChange={setOpenRight} anchor="right" title="Right Drawer">
          Right content
        </Drawer>
        <Drawer open={openTop} onOpenChange={setOpenTop} anchor="top" title="Top Drawer">
          Top content
        </Drawer>
        <Drawer open={openBottom} onOpenChange={setOpenBottom} anchor="bottom" title="Bottom Drawer">
          Bottom content
        </Drawer>
      </div>;
  }
}`,...m.parameters?.docs?.source},description:{story:"Loading, not closable, long content, anchors.",...m.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <DrawerPlayground {...args} />,
  args: {
    footer: <>
        <Button variant="outline">Cancel</Button>
        <Button variant="primary">Submit</Button>
      </>
  }
}`,...w.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: args => {
    const [open, setOpen] = useState(true);
    return <FixedSurface>
        {surface => <>
            <Button onClick={() => setOpen(true)}>Open in surface</Button>
            <Drawer {...args} open={open} onOpenChange={setOpen} container={surface} title="Clipped drawer">
              <p>
                Portal target is the fixed-height surface, not document.body.
              </p>
            </Drawer>
          </>}
      </FixedSurface>;
  }
}`,...u.parameters?.docs?.source},description:{story:"Production-like clip surface — reproduces widget portal positioning bugs.",...u.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    width: '45rem'
  }
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    title: 'Model',
    children: <SelectBox label="Model" placeholder="Choose a model" options={[{
      value: 'gpt-4.1-mini',
      label: 'GPT 4.1 mini'
    }, {
      value: 'gpt-4.1',
      label: 'GPT 4.1'
    }, {
      value: 'claude',
      label: 'Claude'
    }]} />
  },
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole('combobox'));
    const listbox = await body.findByRole('listbox');
    const option = await within(listbox).findByRole('option', {
      name: 'GPT 4.1'
    });
    const rect = option.getBoundingClientRect();
    const topmost = canvasElement.ownerDocument.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    await expect(listbox.contains(topmost)).toBe(true);
  }
}`,...h.parameters?.docs?.source},description:{story:`Portaled popups (select, combobox, dropdown, tooltip) must stack above the
drawer that opens them.`,...h.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <DrawerPlayground {...args} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: /open drawer/i
    }));
    await expect(await body.findByRole('dialog')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
  }
}`,...x.parameters?.docs?.source}}};const Le=["Default","AllVariants","States","Playground","InFixedSurface","CustomWidth","WithSelectInside","OpenInteraction"];export{d as AllVariants,f as CustomWidth,c as Default,u as InFixedSurface,x as OpenInteraction,w as Playground,m as States,h as WithSelectInside,Le as __namedExportsOrder,ke as default};
