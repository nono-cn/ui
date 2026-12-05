import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon, iconSizes, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const ROOT = '[data-ui="icon-root"]'

const view = (props: Record<string, unknown>) => <Icon name="heart" {...props} />

async function renderIcon(props: Record<string, unknown> = {}) {
  const screen = await render(() => view(props))

  return { root: screen.container.querySelector(ROOT)! }
}

const colors = [...themeColors, '#db2777']
const strokes = [1, 1.5, 2, 3]
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["size 'xxl'", { size: 'xxl' }],
  ['stroke 0', { stroke: 0 }],
  ['stroke -1', { stroke: -1 }],
  ['stroke NaN', { stroke: NaN }],
  ["color ''", { color: '' }],
  ["color ' '", { color: ' ' }],
]

describe('Icon', () => {
  showcase({
    stories: {
      Sizes: () =>
        iconSizes.map((size) => (
          <Part name={size} caption>
            <Icon name="heart" size={size} />
          </Part>
        )),
      Colors: () => [
        <Part name="currentColor" caption>
          <span style={{ color: '#2563eb' }}>
            <Icon name="heart" size="lg" />
          </span>
        </Part>,
        ...colors.map((color) => (
          <Part name={color} caption>
            <Icon name="heart" size="lg" color={color} />
          </Part>
        )),
      ],
      Strokes: () =>
        strokes.map((stroke) => (
          <Part name={String(stroke)} caption>
            <Icon name="search" size="xl" stroke={stroke} />
          </Part>
        )),
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <Icon name="search" {...props} />
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({ name: 'icon', nodes: ['root'], render: view })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'icon', render: view })

    describe('aria-hidden', () => {
      it('hides the icon without an accessible name', async () => {
        const { root } = await renderIcon()

        expect(root.getAttribute('aria-hidden')).toBe('true')
      })

      it.each([
        ['aria-label', { 'aria-label': 'Like' }],
        ['aria-labelledby', { 'aria-labelledby': 'label' }],
        ['aria-label in ui.root', { ui: { root: () => ({ 'aria-label': 'Like' }) } }],
      ])('does not hide the icon with %s', async (_, props) => {
        const { root } = await renderIcon(props)

        expect(root.hasAttribute('aria-hidden')).toBe(false)
      })

      it('lets aria-hidden from attrs win', async () => {
        const { root } = await renderIcon({ 'aria-hidden': 'false' })

        expect(root.getAttribute('aria-hidden')).toBe('false')
      })
    })
  })
})
