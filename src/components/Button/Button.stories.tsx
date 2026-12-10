import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { fn } from 'storybook/test'
import {
  Download,
  Send,
  Trash2 as Delete,
  Plus,
  X as Close,
  Settings as Setting,
} from 'lucide-react'

const meta = {
  title: 'Form/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: {
        type: 'select',
      },
      options: [
        'primary',
        'secondary',
        'outline',
        'ghost',
        'link',
        'danger',
        'toolbar',
        'inverse',
      ],
      description: 'Button variant style',
    },
    size: {
      control: {
        type: 'select',
      },
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
    },
    shape: {
      control: {
        type: 'select',
      },
      options: ['default', 'round', 'circle'],
      description: 'Button shape',
    },
    fullWidth: {
      control: {
        type: 'boolean',
      },
      description: 'Whether the button should take full width',
    },
    shadow: {
      control: {
        type: 'boolean',
      },
      description: 'Whether to apply a box shadow to the button',
    },
    loading: {
      control: {
        type: 'boolean',
      },
      description: 'Shows a loading spinner and disables the button',
    },
    active: {
      control: {
        type: 'boolean',
      },
      description: 'Whether the button is in an active/pressed state',
    },
    recording: {
      control: {
        type: 'boolean',
      },
      description: 'Toolbar recording state',
    },
    danger: {
      control: {
        type: 'boolean',
      },
      description: 'Indicates a destructive/dangerous action',
    },
    disabled: {
      control: {
        type: 'boolean',
      },
      description: 'Whether the button is disabled',
    },
    iconPosition: {
      control: {
        type: 'select',
      },
      options: ['left', 'right'],
      description: 'Position of the icon relative to the button text',
    },
    children: {
      control: {
        type: 'text',
      },
      description: 'Button content',
    },
    onClick: {
      description: 'Click handler',
    },
  },
  parameters: {
    controls: { expanded: true },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

/**
 * Primary variant is the default button style with solid background.
 */
export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },
}

/**
 * Secondary variant uses the secondary color palette.
 */
export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
}

/**
 * Outline variant has a transparent background with a border.
 */
export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
}

/**
 * Small size button.
 */
export const Small: Story = {
  args: {
    children: 'Small Button',
    variant: 'primary',
    size: 'sm',
  },
}

/**
 * Medium size button (default).
 */
export const Medium: Story = {
  args: {
    children: 'Medium Button',
    variant: 'primary',
    size: 'md',
  },
}

/**
 * Large size button.
 */
export const Large: Story = {
  args: {
    children: 'Large Button',
    variant: 'primary',
    size: 'lg',
  },
}

/**
 * Full width button that spans the entire container.
 */
export const FullWidth: Story = {
  args: {
    children: 'Full Width Button',
    variant: 'primary',
    fullWidth: true,
  },
}

/**
 * Button with shadow applied.
 */
export const WithShadow: Story = {
  args: {
    children: 'Button with Shadow',
    variant: 'primary',
    shadow: true,
  },
}

/**
 * Primary hover uses `--memori-primary-hover` on the background, not only the border.
 */
export const PrimaryHover: Story = {
  args: {
    children: 'Primary hover',
    variant: 'primary',
  },
}

/**
 * Disabled primary is a solid gray chip: muted icon, no shadow. `:disabled` and `.memori-button--disabled` share it.
 */
export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    variant: 'primary',
    disabled: true,
  },
}

/**
 * Disabled outline matches disabled primary: solid gray chip, muted icon, no shadow.
 */
export const DisabledOutline: Story = {
  args: {
    children: 'Disabled Outline',
    variant: 'outline',
    disabled: true,
  },
}

/**
 * All variants displayed together for comparison.
 */
export const AllVariants: Story = {
  parameters: {
    // Contrasto noto insufficiente su variant="danger" (4.19 vs 4.5:1); in attesa di passaggio design.
    a11y: { test: 'todo' },
  },
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="softSecondary">Soft secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="toolbar">Toolbar</Button>
      <Button variant="inverse">Inverse</Button>
    </div>
  ),
}

/**
 * Link variant — underlined text using primary color (for actions styled as links).
 */
export const Link: Story = {
  args: {
    children: 'Learn more',
    variant: 'link',
  },
}

/**
 * All sizes displayed together for comparison.
 */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Button
        variant="primary"
        size="sm"
      >
        Small
      </Button>
      <Button
        variant="primary"
        size="md"
      >
        Medium
      </Button>
      <Button
        variant="primary"
        size="lg"
      >
        Large
      </Button>
    </div>
  ),
}

/**
 * Ghost variant has a transparent background with no border.
 */
export const Ghost: Story = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost',
  },
}

/**
 * Danger variant for destructive actions.
 */
export const Danger: Story = {
  parameters: {
    // Contrasto noto insufficiente su variant="danger" (4.19 vs 4.5:1); in attesa di passaggio design.
    a11y: { test: 'todo' },
  },
  args: {
    children: 'Delete',
    variant: 'danger',
  },
}

/**
 * Using the danger boolean prop (shorthand for variant="danger").
 */
export const DangerProp: Story = {
  parameters: {
    // Contrasto noto insufficiente su variant="danger" (4.19 vs 4.5:1); in attesa di passaggio design.
    a11y: { test: 'todo' },
  },
  args: {
    children: 'Delete Item',
    danger: true,
  },
}

/**
 * Subtle variants (outline / ghost / link / soft) keep their structure when
 * combined with `danger` and only re-tint to the semantic error palette.
 * Solid variants still fully override to the solid danger style.
 */
export const DangerSubtleVariants: Story = {
  parameters: {
    // Known token contrast gap for danger+subtle variants (tracked for design pass).
    a11y: { test: 'todo' },
  },
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Button
        variant="outline"
        danger
      >
        Outline danger
      </Button>
      <Button
        variant="ghost"
        danger
      >
        Ghost danger
      </Button>
      <Button
        variant="link"
        danger
      >
        Link danger
      </Button>
      <Button
        variant="soft"
        danger
      >
        Soft danger
      </Button>
    </div>
  ),
}

/**
 * Loading state shows a spinner and disables the button.
 */
export const Loading: Story = {
  args: {
    children: 'Submitting...',
    loading: true,
  },
}

/**
 * Loading state with different variants.
 */
export const LoadingVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Button
        variant="primary"
        loading
      >
        Primary
      </Button>
      <Button
        variant="secondary"
        loading
      >
        Secondary
      </Button>
      <Button
        variant="outline"
        loading
      >
        Outline
      </Button>
      <Button
        variant="ghost"
        loading
      >
        Ghost
      </Button>
      <Button
        variant="link"
        loading
      >
        Link
      </Button>
      <Button
        variant="danger"
        loading
      >
        Danger
      </Button>
    </div>
  ),
}

/**
 * Button with icon on the left (default position).
 */
export const WithIconLeft: Story = {
  args: {
    children: 'Download',
    icon: <Download />,
  },
}

/**
 * Button with icon on the right.
 */
export const WithIconRight: Story = {
  args: {
    children: 'Send',
    icon: <Send />,
    iconPosition: 'right',
  },
}

/**
 * Icon-only button (no children).
 */
export const IconOnly: Story = {
  args: {
    icon: <Plus />,
    'aria-label': 'Add item',
  },
}

/**
 * Various icon buttons with different variants.
 */
export const IconButtons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Button
        variant="primary"
        icon={<Plus />}
        aria-label="Add"
      />
      <Button
        variant="secondary"
        icon={<Setting />}
        aria-label="Settings"
      />
      <Button
        variant="outline"
        icon={<Download />}
        aria-label="Download"
      />
      <Button
        variant="ghost"
        icon={<Close />}
        aria-label="Close"
      />
      <Button
        variant="link"
        icon={<Download />}
        aria-label="Download link"
      />
      <Button
        variant="danger"
        icon={<Delete />}
        aria-label="Delete"
      />
    </div>
  ),
}

/**
 * Round shape button with pill-shaped border radius.
 */
export const RoundShape: Story = {
  args: {
    children: 'Round Button',
    shape: 'round',
  },
}

/**
 * Circle shape button (typically used with icons).
 */
export const CircleShape: Story = {
  args: {
    icon: <Plus />,
    shape: 'circle',
    'aria-label': 'Add item',
  },
}

/**
 * All shapes displayed together.
 */
export const AllShapes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Button shape="default">Default</Button>
      <Button shape="round">Round</Button>
      <Button
        shape="circle"
        icon={<Plus />}
        aria-label="Add"
      />
    </div>
  ),
}

/**
 * Circle shape in different sizes.
 */
export const CircleSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Button
        shape="circle"
        size="sm"
        icon={<Plus />}
        aria-label="Add small"
      />
      <Button
        shape="circle"
        size="md"
        icon={<Plus />}
        aria-label="Add medium"
      />
      <Button
        shape="circle"
        size="lg"
        icon={<Plus />}
        aria-label="Add large"
      />
    </div>
  ),
}

/**
 * Toolbar toggle. Active fill is `--memori-icon-active-bg`.
 */
export const ToolbarActive: Story = {
  args: {
    children: 'Toolbar active',
    variant: 'toolbar',
    active: true,
  },
}

/**
 * Toolbar recording stop. Neutral gray fill and dark icon; send stays the only primary.
 */
export const ToolbarRecording: Story = {
  args: {
    children: 'Recording',
    variant: 'toolbar',
    recording: true,
  },
}

/**
 * Contrast ink: dark on a light canvas, light when the theme is dark.
 * Hover and active use their own washes of the same token.
 */
export const Inverse: Story = {
  args: {
    children: 'Inverse',
    variant: 'inverse',
  },
}

/**
 * Circle does not scale on hover or press.
 */
export const CircleWithoutScale: Story = {
  args: {
    variant: 'primary',
    shape: 'circle',
    icon: <Plus />,
    'aria-label': 'Add',
  },
}

/**
 * Active state for toggle buttons.
 */
export const Active: Story = {
  args: {
    children: 'Active Button',
    active: true,
  },
}

/**
 * Active state with different variants.
 */
export const ActiveVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Button
        variant="primary"
        active
      >
        Primary Active
      </Button>
      <Button
        variant="secondary"
        active
      >
        Secondary Active
      </Button>
      <Button
        variant="outline"
        active
      >
        Outline Active
      </Button>
      <Button
        variant="ghost"
        active
      >
        Ghost Active
      </Button>
      <Button
        variant="link"
        active
      >
        Link Active
      </Button>
    </div>
  ),
}

/**
 * Disabled ghost button.
 */
export const DisabledGhost: Story = {
  args: {
    children: 'Disabled Ghost',
    variant: 'ghost',
    disabled: true,
  },
}

/**
 * Disabled danger button.
 */
export const DisabledDanger: Story = {
  args: {
    children: 'Disabled Danger',
    variant: 'danger',
    disabled: true,
  },
}

/**
 * Disabled danger — background uses the semantic error color (`--memori-error`), not primary-disabled.
 * Compare with disabled primary in {@link AllVariants} or {@link Disabled}.
 */
export const DisabledDangerSemanticBackground: Story = {
  args: {
    children: 'Delete',
    variant: 'danger',
    disabled: true,
  },
}

/**
 * Disabled primary, icon-only — on dark theme the icon should render white (`currentColor` / `--memori-surface-contrast-inverse`).
 * Storybook dark background applies `data-theme="dark"` on the document root (see `.storybook/preview.ts`).
 */
export const DisabledPrimaryIconOnlyDark: Story = {
  args: {
    variant: 'primary',
    icon: <Plus />,
    disabled: true,
    'aria-label': 'Add (disabled)',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
}

/**
 * Disabled primary with icon and label — same dark-theme white content as {@link DisabledPrimaryIconOnlyDark}.
 */
export const DisabledPrimaryWithIconDark: Story = {
  args: {
    variant: 'primary',
    icon: <Download />,
    children: 'Download',
    disabled: true,
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
}

/**
 * Dark theme regression: disabled primary icon-only (white icon) and disabled danger (error background).
 */
export const DisabledContextsDark: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        maxWidth: 360,
      }}
    >
      <div>
        <p
          style={{
            margin: '0 0 8px',
            fontSize: 12,
            opacity: 0.85,
            color: 'inherit',
          }}
        >
          Primary · icon-only · disabled — icon white
        </p>
        <Button
          variant="primary"
          icon={<Plus />}
          disabled
          aria-label="Add (disabled)"
        />
      </div>
      <div>
        <p
          style={{
            margin: '0 0 8px',
            fontSize: 12,
            opacity: 0.85,
            color: 'inherit',
          }}
        >
          Primary · icon + label · disabled — content white
        </p>
        <Button
          variant="primary"
          icon={<Download />}
          disabled
        >
          Download
        </Button>
      </div>
      <div>
        <p
          style={{
            margin: '0 0 8px',
            fontSize: 12,
            opacity: 0.85,
            color: 'inherit',
          }}
        >
          Danger · disabled — error-colored background
        </p>
        <Button
          variant="danger"
          disabled
        >
          Delete
        </Button>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
}

/**
 * All variants including new ones displayed together.
 */
export const AllVariantsComplete: Story = {
  parameters: {
    // Contrasto noto insufficiente su variant="danger" (4.19 vs 4.5:1); in attesa di passaggio design.
    a11y: { test: 'todo' },
  },
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="toolbar">Toolbar</Button>
      <Button variant="inverse">Inverse</Button>
    </div>
  ),
}

/**
 * Comprehensive example showing all features.
 */
export const Showcase: Story = {
  parameters: {
    // Contrasto noto insufficiente su variant="danger" (4.19 vs 4.5:1); in attesa di passaggio design.
    a11y: { test: 'todo' },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h4 style={{ margin: '0 0 8px 0', color: 'currentColor' }}>Variants</h4>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="toolbar">Toolbar</Button>
          <Button variant="inverse">Inverse</Button>
        </div>
      </div>

      <div>
        <h4 style={{ margin: '0 0 8px 0', color: 'currentColor' }}>
          With Icons
        </h4>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button icon={<Download />}>Download</Button>
          <Button
            icon={<Send />}
            iconPosition="right"
          >
            Send
          </Button>
          <Button
            variant="danger"
            icon={<Delete />}
          >
            Delete
          </Button>
        </div>
      </div>

      <div>
        <h4 style={{ margin: '0 0 8px 0', color: 'currentColor' }}>
          Loading States
        </h4>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button loading>Submitting</Button>
          <Button
            variant="outline"
            loading
          >
            Loading
          </Button>
          <Button
            variant="danger"
            loading
          >
            Deleting
          </Button>
        </div>
      </div>

      <div>
        <h4 style={{ margin: '0 0 8px 0', color: 'currentColor' }}>Shapes</h4>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Button shape="default">Default</Button>
          <Button shape="round">Round Shape</Button>
          <Button
            shape="circle"
            icon={<Plus />}
            aria-label="Add"
          />
          <Button
            shape="circle"
            variant="danger"
            icon={<Close />}
            aria-label="Close"
          />
        </div>
      </div>

      <div>
        <h4 style={{ margin: '0 0 8px 0', color: 'currentColor' }}>
          Icon-only Buttons
        </h4>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Button
            size="sm"
            icon={<Setting />}
            aria-label="Settings"
          />
          <Button
            size="md"
            icon={<Setting />}
            aria-label="Settings"
          />
          <Button
            size="lg"
            icon={<Setting />}
            aria-label="Settings"
          />
        </div>
      </div>
    </div>
  ),
}
