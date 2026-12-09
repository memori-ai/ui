import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const SRC_ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..')
const modalCss = readFileSync(
  join(SRC_ROOT, 'components/Modal/styles.css'),
  'utf8',
)
const variablesCss = readFileSync(join(SRC_ROOT, 'theme/variables.css'), 'utf8')

function block(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = css.match(
    new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`),
  )
  if (!match?.[1]) throw new Error(`No rule for ${selector}`)
  return match[1]
}

function declaration(body: string, property: string): string | undefined {
  return body
    .match(new RegExp(`(?:^|[;\\s])${property}\\s*:\\s*([^;]+);`))?.[1]
    ?.trim()
    .replace(/\s+/g, ' ')
}

const BACKDROP_TOKEN = '--memori-modal-backdrop-background'

describe('Modal backdrop', () => {
  it('defaults the backdrop token to black at 35% in :root', () => {
    expect(declaration(block(variablesCss, ':root'), BACKDROP_TOKEN)).toBe(
      'color-mix(in srgb, #000 35%, transparent)',
    )
  })

  it('keeps the token out of the dark theme block so host overrides survive data-theme', () => {
    const dark = block(variablesCss, ':root.dark')
    expect(declaration(dark, BACKDROP_TOKEN)).toBeUndefined()
  })

  it('paints the token under the blur', () => {
    const backdrop = block(modalCss, '.memori-modal__backdrop')
    expect(declaration(backdrop, 'background-color')).toBe(
      `var(${BACKDROP_TOKEN})`,
    )
    expect(declaration(backdrop, 'backdrop-filter')).toBe(
      'blur(var(--memori-blur-background))',
    )
  })
})

describe('Modal title', () => {
  it('defaults to the xl text size (20px)', () => {
    expect(
      declaration(block(modalCss, '.memori-modal__title'), 'font-size'),
    ).toBe('var(--memori-text-size-xl)')
  })

  it.each(['md', 'lg', '2xl', '3xl'])(
    'maps titleSize %s to its text size token',
    size => {
      expect(
        declaration(
          block(modalCss, `.memori-modal__title--${size}`),
          'font-size',
        ),
      ).toBe(`var(--memori-text-size-${size})`)
    },
  )

  it('wraps long words instead of overflowing', () => {
    expect(
      declaration(block(modalCss, '.memori-modal__title'), 'overflow-wrap'),
    ).toBe('anywhere')
  })
})
