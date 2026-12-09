import{j as e,R as l}from"./iframe-YSzUGkQf.js";import{M as i}from"./Modal-CqzDYyyd.js";import{F as L}from"./decorators-BfoYMYVz.js";import{B as a}from"./Button-o1mkb8A_.js";import"./preload-helper-Ct5FWWRu.js";import"./index-Coz-MwrM.js";import"./Spin-BcpaIBNZ.js";import"./loader-circle-DgGLxYQ-.js";import"./createLucideIcon-_QB5l8Uj.js";import"./useStableId-BQ5Dvkzq.js";import"./useTranslation-DrgDJfHL.js";import"./index-yBBobcuT.js";import"./x-2zvGHInX.js";import"./DialogRoot-BHFWMcfy.js";import"./useRenderElement-DhzAbKyI.js";import"./FloatingRootStore-CxPPqdws.js";import"./useOpenChangeComplete-DcPnLp6d.js";import"./useStableCallback-BAjJxOXG.js";import"./index-B5SbclnK.js";import"./index-BQ8HB6jU.js";import"./useOnMount-BBHDUQHF.js";import"./floating-ui.utils.dom-CD9j5gni.js";import"./addEventListener-C7Nm7Zds.js";import"./constants-DJiZRvfW.js";import"./index-CrKpE0_5.js";import"./shadowDom-fd3sD13_.js";import"./constants-D6lGsx5r.js";import"./visuallyHidden-BI2aS7uD.js";import"./useId-rympuPXF.js";import"./composite-BXPnQgwA.js";import"./useBaseUiId-gWg71oSh.js";import"./useTimeout-B4mk_RWa.js";import"./useTransitionStatus-1-5eoOL-.js";import"./useButton-BI4BvRdb.js";import"./composite-BCEvKwGi.js";import"./InternalBackdrop-BfP-8z64.js";import"./useValueAsRef-BX6iQXPZ.js";import"./inertValue-BZ-eWote.js";import"./store-kNtdWXC3.js";const{expect:s,userEvent:c,waitFor:z,within:d}=__STORYBOOK_MODULE_TEST__,Oe={title:"Overlay/Modal",component:i,tags:["autodocs"],argTypes:{title:{control:{type:"text"}},titleSize:{control:{type:"select"},options:["md","lg","xl","2xl","3xl"],table:{defaultValue:{summary:"xl"}}},description:{control:{type:"text"}},loading:{control:{type:"boolean"}},closable:{control:{type:"boolean"}},closeOnOverlayClick:{control:{type:"boolean"}},closeOnEsc:{control:{type:"boolean"}},size:{control:{type:"select"},options:["sm","md","lg","xl","full"]},centered:{control:{type:"boolean"}},animated:{control:{type:"boolean"}},className:{control:{type:"text"}}},parameters:{controls:{expanded:!0}},render:o=>{const[t,n]=l.useState(!!o.open||!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Modal"}),e.jsx(i,{...o,open:t,onOpenChange:r=>{n(r),o.onOpenChange?.(r)}})]})}},u=e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."}),e.jsx("h3",{children:"Suspendisse a sodales nulla, sed semper nisi."}),e.jsx("p",{children:"Proin tincidunt enim in felis aliquet, a ultricies purus bibendum."}),e.jsxs("ul",{children:[e.jsx("li",{children:"Quisque in ultrices lectus."}),e.jsx("li",{children:"Quisque in ultrices lectus."}),e.jsx("li",{children:"Quisque in ultrices lectus."})]}),e.jsx("p",{children:"Nulla at urna diam."})]}),D=e.jsxs(e.Fragment,{children:[e.jsx(a,{variant:"primary",children:"OK"}),e.jsx(a,{children:"Cancel"})]}),_=e.jsx(a,{variant:"primary",children:"OK"}),x={args:{open:!1,closable:!0,onOpenChange:()=>{}}},C={args:{open:!0,closable:!0,onOpenChange:()=>{},"aria-label":"Modal"}},k={args:{open:!0,closable:!0,onOpenChange:()=>{},title:"Modal Title"}},O={args:{open:!0,closable:!0,onOpenChange:()=>{},title:"Modal Title",description:"Modal Description"}},f={args:{open:!0,closable:!0,onOpenChange:()=>{},title:"Modal Title",description:"Modal Description",loading:!0}},S={args:{open:!0,closable:!0,onOpenChange:()=>{},title:"Modal Title",description:"Modal Description",footer:D}},w={args:{open:!0,closable:!1,onOpenChange:()=>{},title:"Modal Title",description:"Modal Description",footer:_}},M={args:{open:!0,closable:!0,onOpenChange:()=>{},title:"Modal Title",description:"Modal Description",footer:D},render:o=>{const[t,n]=l.useState(!!o.open||!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Modal"}),e.jsxs(i,{...o,open:t,onOpenChange:r=>{n(r),o.onOpenChange?.(r)},children:[u,u,u,u,u]})]})}},B={render:()=>{const[o,t]=l.useState(null);return e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:[e.jsx(a,{onClick:()=>t("sm"),children:"Small"}),e.jsx(a,{onClick:()=>t("md"),children:"Medium"}),e.jsx(a,{onClick:()=>t("lg"),children:"Large"}),e.jsx(a,{onClick:()=>t("xl"),children:"Extra Large"}),e.jsx(a,{onClick:()=>t("full"),children:"Full Width"})]}),o&&e.jsx(i,{open:!0,onOpenChange:()=>t(null),title:`${o.toUpperCase()} Modal`,size:o,children:e.jsxs("p",{children:["This is a ",o," sized modal."]})})]})}},v={args:{open:!0,closable:!0,onOpenChange:()=>{},title:"Custom Width Modal",width:"90%",widthMd:"600px",widthLg:"800px"}},j={args:{open:!0,closable:!0,onOpenChange:()=>{},title:"Lifecycle Callbacks",onAfterOpen:()=>{console.log("Modal opened!")},onAfterClose:()=>{console.log("Modal closed!")}}},m={parameters:{layout:"fullscreen"},render:()=>{const[o,t]=l.useState(!0);return e.jsx(L,{children:n=>e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>t(!0),children:"Open in surface"}),e.jsx(i,{open:o,onOpenChange:t,container:n,title:"Clipped modal",size:"sm",children:e.jsx("p",{children:"Portal mounts inside the fixed surface, not document.body."})})]})})}},E={args:{open:!1,closable:!0,title:"Interactive modal",children:e.jsx("p",{children:"Opened via play function."})},play:async({canvasElement:o})=>{const t=d(o),n=d(o.ownerDocument.body),r=t.getByRole("button",{name:/open modal/i});await c.click(r),await s(await n.findByRole("dialog")).toBeInTheDocument();const p=o.ownerDocument.querySelector(".memori-modal__backdrop");await s(getComputedStyle(p).backgroundColor).toMatch(/^(color\(srgb 0 0 0 \/ 0\.35\)|rgba\(0, 0, 0, 0\.35\))$/),await c.keyboard("{Escape}"),await z(()=>s(n.queryByRole("dialog")).toBeNull()),await s(r).toHaveFocus()}},T="color-mix(in srgb, var(--memori-primary) 30%, transparent)",g={args:{open:!0,closable:!0,title:"Custom backdrop",children:e.jsxs("p",{children:[e.jsx("code",{children:"--memori-modal-backdrop-background"})," is set on"," ",e.jsx("code",{children:"body"}),"."]})},decorators:[o=>(l.useLayoutEffect(()=>{const{style:t}=document.body;return t.setProperty("--memori-modal-backdrop-background",T),()=>{t.removeProperty("--memori-modal-backdrop-background")}},[]),e.jsx(o,{}))],play:async({canvasElement:o})=>{const t=o.ownerDocument;await d(t.body).findByRole("dialog");const n=t.createElement("div");n.style.backgroundColor=T,t.body.append(n);const r=getComputedStyle(n).backgroundColor;n.remove();const p=t.querySelector(".memori-modal__backdrop");await s(getComputedStyle(p).backgroundColor).toBe(r),await c.keyboard("{Escape}")}},h={args:{open:!0,closable:!0,title:"Delete the selected Agent and all of its conversations permanently",children:e.jsx("p",{children:"The title wraps instead of running under the close button."})},play:async({canvasElement:o})=>{const t=o.ownerDocument,n=await d(t.body).findByRole("dialog"),r=n.querySelector(".memori-modal__title"),p=n.querySelector(".memori-modal__close").getBoundingClientRect(),R=r.getBoundingClientRect().right-parseFloat(getComputedStyle(r).paddingRight);await s(R).toBeLessThanOrEqual(p.left),await c.keyboard("{Escape}")}},b={args:{open:!0,closable:!0,title:"Larger title",titleSize:"2xl",children:e.jsx("p",{children:"The title uses --memori-text-size-2xl (24px)."})},play:async({canvasElement:o})=>{const t=await d(o.ownerDocument.body).findByRole("dialog"),n=d(t).getByRole("heading",{name:"Larger title"});await s(getComputedStyle(n).fontSize).toBe("24px"),await c.keyboard("{Escape}")}},y={render:()=>{const[o,t]=l.useState(!0),[n,r]=l.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>t(!0),children:"Open Modal"}),e.jsxs(i,{open:o,onOpenChange:t,title:"Agent settings",children:[e.jsx("p",{children:"Opening a nested modal adds a second backdrop on top."}),e.jsx(a,{onClick:()=>r(!0),children:"Open nested modal"})]}),e.jsx(i,{open:n,onOpenChange:r,stacking:"stacked",size:"sm",title:"Discard changes?",children:e.jsx("p",{children:"The stacked modal follows the same backdrop and title rules."})})]})},play:async({canvasElement:o})=>{const t=o.ownerDocument;await z(()=>s(t.querySelectorAll('[role="dialog"]')).toHaveLength(2));const n=[...t.querySelectorAll(".memori-modal__backdrop")];await s(n).toHaveLength(2);for(const r of n)await s(getComputedStyle(r).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");await s(n[1]).toHaveClass("memori-modal--stacked"),await c.keyboard("{Escape}"),await c.keyboard("{Escape}")}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    closable: true,
    onOpenChange: () => {}
  }
}`,...x.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    'aria-label': 'Modal'
  }
}`,...C.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title'
  }
}`,...k.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description'
  }
}`,...O.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    loading: true
  }
}`,...f.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    footer
  }
}`,...S.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: false,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    footer: footerNonClosableModal
  }
}`,...w.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    footer
  },
  render: (args: ModalProps) => {
    const [isOpen, setIsOpen] = React.useState(!!args.open || false);
    return <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal {...args} open={isOpen} onOpenChange={open => {
        setIsOpen(open);
        args.onOpenChange?.(open);
      }}>
          {content}
          {content}
          {content}
          {content}
          {content}
        </Modal>
      </>;
  }
}`,...M.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [openSize, setOpenSize] = React.useState<'sm' | 'md' | 'lg' | 'xl' | 'full' | null>(null);
    return <>
        <div style={{
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap'
      }}>
          <Button onClick={() => setOpenSize('sm')}>Small</Button>
          <Button onClick={() => setOpenSize('md')}>Medium</Button>
          <Button onClick={() => setOpenSize('lg')}>Large</Button>
          <Button onClick={() => setOpenSize('xl')}>Extra Large</Button>
          <Button onClick={() => setOpenSize('full')}>Full Width</Button>
        </div>
        {openSize && <Modal open={true} onOpenChange={() => setOpenSize(null)} title={\`\${openSize.toUpperCase()} Modal\`} size={openSize}>
            <p>This is a {openSize} sized modal.</p>
          </Modal>}
      </>;
  }
}`,...B.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Custom Width Modal',
    width: '90%',
    widthMd: '600px',
    widthLg: '800px'
  }
}`,...v.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Lifecycle Callbacks',
    onAfterOpen: () => {
      console.log('Modal opened!');
    },
    onAfterClose: () => {
      console.log('Modal closed!');
    }
  }
}`,...j.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => {
    const [open, setOpen] = React.useState(true);
    return <FixedSurface>
        {surface => <>
            <Button onClick={() => setOpen(true)}>Open in surface</Button>
            <Modal open={open} onOpenChange={setOpen} container={surface} title="Clipped modal" size="sm">
              <p>Portal mounts inside the fixed surface, not document.body.</p>
            </Modal>
          </>}
      </FixedSurface>;
  }
}`,...m.parameters?.docs?.source},description:{story:"Portal clipped to a fixed-height surface (widget embed).",...m.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    closable: true,
    title: 'Interactive modal',
    children: <p>Opened via play function.</p>
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: /open modal/i
    });
    await userEvent.click(trigger);
    await expect(await body.findByRole('dialog')).toBeInTheDocument();
    const backdrop = canvasElement.ownerDocument.querySelector('.memori-modal__backdrop');
    await expect(getComputedStyle(backdrop!).backgroundColor).toMatch(/^(color\\(srgb 0 0 0 \\/ 0\\.35\\)|rgba\\(0, 0, 0, 0\\.35\\))$/);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    await expect(trigger).toHaveFocus();
  }
}`,...E.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    title: 'Custom backdrop',
    children: <p>
        <code>--memori-modal-backdrop-background</code> is set on{' '}
        <code>body</code>.
      </p>
  },
  decorators: [Story => {
    React.useLayoutEffect(() => {
      const {
        style
      } = document.body;
      style.setProperty('--memori-modal-backdrop-background', CUSTOM_BACKDROP);
      return () => {
        style.removeProperty('--memori-modal-backdrop-background');
      };
    }, []);
    return <Story />;
  }],
  play: async ({
    canvasElement
  }) => {
    const doc = canvasElement.ownerDocument;
    await within(doc.body).findByRole('dialog');
    const probe = doc.createElement('div');
    probe.style.backgroundColor = CUSTOM_BACKDROP;
    doc.body.append(probe);
    const expected = getComputedStyle(probe).backgroundColor;
    probe.remove();
    const backdrop = doc.querySelector('.memori-modal__backdrop');
    await expect(getComputedStyle(backdrop!).backgroundColor).toBe(expected);
    await userEvent.keyboard('{Escape}');
  }
}`,...g.parameters?.docs?.source},description:{story:"Hosts restyle the backdrop through `--memori-modal-backdrop-background` only\n(set it to `transparent` to remove the tint). The blur token still applies.",...g.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    title: 'Delete the selected Agent and all of its conversations permanently',
    children: <p>The title wraps instead of running under the close button.</p>
  },
  play: async ({
    canvasElement
  }) => {
    const doc = canvasElement.ownerDocument;
    const dialog = await within(doc.body).findByRole('dialog');
    const title = dialog.querySelector('.memori-modal__title')!;
    const close = dialog.querySelector('.memori-modal__close')!.getBoundingClientRect();
    const textRight = title.getBoundingClientRect().right - parseFloat(getComputedStyle(title).paddingRight);
    await expect(textRight).toBeLessThanOrEqual(close.left);
    await userEvent.keyboard('{Escape}');
  }
}`,...h.parameters?.docs?.source},description:{story:"Long titles wrap and keep clear of the close button (check at 375px).",...h.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    closable: true,
    title: 'Larger title',
    titleSize: '2xl',
    children: <p>The title uses --memori-text-size-2xl (24px).</p>
  },
  play: async ({
    canvasElement
  }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog');
    const title = within(dialog).getByRole('heading', {
      name: 'Larger title'
    });
    await expect(getComputedStyle(title).fontSize).toBe('24px');
    await userEvent.keyboard('{Escape}');
  }
}`,...b.parameters?.docs?.source},description:{story:"`titleSize` picks a step of the `--memori-text-size-*` scale (default `xl`).",...b.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [outer, setOuter] = React.useState(true);
    const [inner, setInner] = React.useState(true);
    return <>
        <Button onClick={() => setOuter(true)}>Open Modal</Button>
        <Modal open={outer} onOpenChange={setOuter} title="Agent settings">
          <p>Opening a nested modal adds a second backdrop on top.</p>
          <Button onClick={() => setInner(true)}>Open nested modal</Button>
        </Modal>
        <Modal open={inner} onOpenChange={setInner} stacking="stacked" size="sm" title="Discard changes?">
          <p>The stacked modal follows the same backdrop and title rules.</p>
        </Modal>
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const doc = canvasElement.ownerDocument;
    await waitFor(() => expect(doc.querySelectorAll('[role="dialog"]')).toHaveLength(2));
    const backdrops = [...doc.querySelectorAll('.memori-modal__backdrop')];
    await expect(backdrops).toHaveLength(2);
    for (const backdrop of backdrops) {
      await expect(getComputedStyle(backdrop).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    }
    await expect(backdrops[1]).toHaveClass('memori-modal--stacked');
    await userEvent.keyboard('{Escape}');
    await userEvent.keyboard('{Escape}');
  }
}`,...y.parameters?.docs?.source},description:{story:'A second modal opened from the first one (`stacking="stacked"`).',...y.parameters?.docs?.description}}};const fe=["Default","Open","WithTitle","WithTitleAndDescription","Loading","WithFooter","NonClosable","WithALotOfContent","SizeVariants","CustomWidths","LifecycleCallbacks","InFixedSurface","OpenInteraction","CustomBackdrop","LongTitle","TitleSize","Stacked"];export{g as CustomBackdrop,v as CustomWidths,x as Default,m as InFixedSurface,j as LifecycleCallbacks,f as Loading,h as LongTitle,w as NonClosable,C as Open,E as OpenInteraction,B as SizeVariants,y as Stacked,b as TitleSize,M as WithALotOfContent,S as WithFooter,k as WithTitle,O as WithTitleAndDescription,fe as __namedExportsOrder,Oe as default};
