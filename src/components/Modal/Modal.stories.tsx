import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import Modal, { type ModalProps } from './Modal'
import Button from '../Button'
import { FixedSurface } from '../../../.storybook/decorators'

const meta = {
  title: 'Overlay/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: {
        type: 'text',
      },
    },
    titleSize: {
      control: {
        type: 'select',
      },
      options: ['md', 'lg', 'xl', '2xl', '3xl'],
      table: { defaultValue: { summary: 'xl' } },
    },
    description: {
      control: {
        type: 'text',
      },
    },
    loading: {
      control: {
        type: 'boolean',
      },
    },
    closable: {
      control: {
        type: 'boolean',
      },
    },
    closeOnOverlayClick: {
      control: {
        type: 'boolean',
      },
    },
    closeOnEsc: {
      control: {
        type: 'boolean',
      },
    },
    size: {
      control: {
        type: 'select',
      },
      options: ['sm', 'md', 'lg', 'xl', 'full'],
    },
    centered: {
      control: {
        type: 'boolean',
      },
    },
    animated: {
      control: {
        type: 'boolean',
      },
    },
    className: {
      control: {
        type: 'text',
      },
    },
  },
  parameters: {
    controls: { expanded: true },
  },
  render: (args: ModalProps) => {
    const [isOpen, setIsOpen] = React.useState(!!args.open || false)

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          {...args}
          open={isOpen}
          onOpenChange={open => {
            setIsOpen(open)
            args.onOpenChange?.(open)
          }}
        />
      </>
    )
  },
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

const content = (
  <>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    <h3>Suspendisse a sodales nulla, sed semper nisi.</h3>
    <p>Proin tincidunt enim in felis aliquet, a ultricies purus bibendum.</p>
    <ul>
      <li>Quisque in ultrices lectus.</li>
      <li>Quisque in ultrices lectus.</li>
      <li>Quisque in ultrices lectus.</li>
    </ul>
    <p>Nulla at urna diam.</p>
  </>
)

const footer = (
  <>
    <Button variant="primary">OK</Button>
    <Button>Cancel</Button>
  </>
)

const footerNonClosableModal = <Button variant="primary">OK</Button>

export const Default: Story = {
  args: {
    open: false,
    closable: true,
    onOpenChange: () => {},
  },
}

export const Open: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    'aria-label': 'Modal',
  },
}

export const WithTitle: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
  },
}

export const WithTitleAndDescription: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
  },
}

export const Loading: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    loading: true,
  },
}

export const WithFooter: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    footer,
  },
}

export const NonClosable: Story = {
  args: {
    open: true,
    closable: false,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    footer: footerNonClosableModal,
  },
}

export const WithALotOfContent: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Modal Title',
    description: 'Modal Description',
    footer,
  },
  render: (args: ModalProps) => {
    const [isOpen, setIsOpen] = React.useState(!!args.open || false)

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          {...args}
          open={isOpen}
          onOpenChange={open => {
            setIsOpen(open)
            args.onOpenChange?.(open)
          }}
        >
          {content}
          {content}
          {content}
          {content}
          {content}
        </Modal>
      </>
    )
  },
}

export const SizeVariants: Story = {
  render: () => {
    const [openSize, setOpenSize] = React.useState<
      'sm' | 'md' | 'lg' | 'xl' | 'full' | null
    >(null)

    return (
      <>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Button onClick={() => setOpenSize('sm')}>Small</Button>
          <Button onClick={() => setOpenSize('md')}>Medium</Button>
          <Button onClick={() => setOpenSize('lg')}>Large</Button>
          <Button onClick={() => setOpenSize('xl')}>Extra Large</Button>
          <Button onClick={() => setOpenSize('full')}>Full Width</Button>
        </div>
        {openSize && (
          <Modal
            open={true}
            onOpenChange={() => setOpenSize(null)}
            title={`${openSize.toUpperCase()} Modal`}
            size={openSize}
          >
            <p>This is a {openSize} sized modal.</p>
          </Modal>
        )}
      </>
    )
  },
}

export const CustomWidths: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Custom Width Modal',
    width: '90%',
    widthMd: '600px',
    widthLg: '800px',
  },
}

export const LifecycleCallbacks: Story = {
  args: {
    open: true,
    closable: true,
    onOpenChange: () => {},
    title: 'Lifecycle Callbacks',
    onAfterOpen: () => {
      console.log('Modal opened!')
    },
    onAfterClose: () => {
      console.log('Modal closed!')
    },
  },
}

/** Portal clipped to a fixed-height surface (widget embed). */
export const InFixedSurface: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [open, setOpen] = React.useState(true)
    return (
      <FixedSurface>
        {surface => (
          <>
            <Button onClick={() => setOpen(true)}>Open in surface</Button>
            <Modal
              open={open}
              onOpenChange={setOpen}
              container={surface}
              title="Clipped modal"
              size="sm"
            >
              <p>Portal mounts inside the fixed surface, not document.body.</p>
            </Modal>
          </>
        )}
      </FixedSurface>
    )
  },
}

export const OpenInteraction: Story = {
  args: {
    open: false,
    closable: true,
    title: 'Interactive modal',
    children: <p>Opened via play function.</p>,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)
    const trigger = canvas.getByRole('button', { name: /open modal/i })
    await userEvent.click(trigger)
    await expect(await body.findByRole('dialog')).toBeInTheDocument()
    const backdrop = canvasElement.ownerDocument.querySelector(
      '.memori-modal__backdrop',
    )
    await expect(getComputedStyle(backdrop!).backgroundColor).toMatch(
      /^(color\(srgb 0 0 0 \/ 0\.35\)|rgba\(0, 0, 0, 0\.35\))$/,
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(trigger).toHaveFocus()
  },
}

const CUSTOM_BACKDROP =
  'color-mix(in srgb, var(--memori-primary) 30%, transparent)'

/**
 * Hosts restyle the backdrop through `--memori-modal-backdrop-background` only
 * (set it to `transparent` to remove the tint). The blur token still applies.
 */
export const CustomBackdrop: Story = {
  args: {
    open: true,
    closable: true,
    title: 'Custom backdrop',
    children: (
      <p>
        <code>--memori-modal-backdrop-background</code> is set on{' '}
        <code>body</code>.
      </p>
    ),
  },
  decorators: [
    Story => {
      React.useLayoutEffect(() => {
        const { style } = document.body
        style.setProperty('--memori-modal-backdrop-background', CUSTOM_BACKDROP)
        return () => {
          style.removeProperty('--memori-modal-backdrop-background')
        }
      }, [])
      return <Story />
    },
  ],
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument
    await within(doc.body).findByRole('dialog')
    const probe = doc.createElement('div')
    probe.style.backgroundColor = CUSTOM_BACKDROP
    doc.body.append(probe)
    const expected = getComputedStyle(probe).backgroundColor
    probe.remove()
    const backdrop = doc.querySelector('.memori-modal__backdrop')
    await expect(getComputedStyle(backdrop!).backgroundColor).toBe(expected)
    await userEvent.keyboard('{Escape}')
  },
}

/** Long titles wrap and keep clear of the close button (check at 375px). */
export const LongTitle: Story = {
  args: {
    open: true,
    closable: true,
    title: 'Delete the selected Agent and all of its conversations permanently',
    children: <p>The title wraps instead of running under the close button.</p>,
  },
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument
    const dialog = await within(doc.body).findByRole('dialog')
    const title = dialog.querySelector('.memori-modal__title')!
    const close = dialog
      .querySelector('.memori-modal__close')!
      .getBoundingClientRect()
    const textRight =
      title.getBoundingClientRect().right -
      parseFloat(getComputedStyle(title).paddingRight)
    await expect(textRight).toBeLessThanOrEqual(close.left)
    await userEvent.keyboard('{Escape}')
  },
}

/** `titleSize` picks a step of the `--memori-text-size-*` scale (default `xl`). */
export const TitleSize: Story = {
  args: {
    open: true,
    closable: true,
    title: 'Larger title',
    titleSize: '2xl',
    children: <p>The title uses --memori-text-size-2xl (24px).</p>,
  },
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
    )
    const title = within(dialog).getByRole('heading', { name: 'Larger title' })
    await expect(getComputedStyle(title).fontSize).toBe('24px')
    await userEvent.keyboard('{Escape}')
  },
}

/** A second modal opened from the first one (`stacking="stacked"`). */
export const Stacked: Story = {
  render: () => {
    const [outer, setOuter] = React.useState(true)
    const [inner, setInner] = React.useState(true)
    return (
      <>
        <Button onClick={() => setOuter(true)}>Open Modal</Button>
        <Modal
          open={outer}
          onOpenChange={setOuter}
          title="Agent settings"
        >
          <p>Opening a nested modal adds a second backdrop on top.</p>
          <Button onClick={() => setInner(true)}>Open nested modal</Button>
        </Modal>
        <Modal
          open={inner}
          onOpenChange={setInner}
          stacking="stacked"
          size="sm"
          title="Discard changes?"
        >
          <p>The stacked modal follows the same backdrop and title rules.</p>
        </Modal>
      </>
    )
  },
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument
    await waitFor(() =>
      expect(doc.querySelectorAll('[role="dialog"]')).toHaveLength(2),
    )
    const backdrops = [...doc.querySelectorAll('.memori-modal__backdrop')]
    await expect(backdrops).toHaveLength(2)
    for (const backdrop of backdrops) {
      await expect(getComputedStyle(backdrop).backgroundColor).not.toBe(
        'rgba(0, 0, 0, 0)',
      )
    }
    await expect(backdrops[1]).toHaveClass('memori-modal--stacked')
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
  },
}
