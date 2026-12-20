import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon, iconAttrsExclude, iconSizes, themeColors } from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-root"]'

const name = 'check'

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

const renderRoot = async (props: Record<string, unknown>) => {
  const { container } = await render(() => viewIcon(props))
  return container.querySelector(ROOT)!
}

describe('Icon', () => {
  describe('showcases', () => {
    snapshotShowcases(Icon, [
      // Base
      ['every icon', { props: { name } }],
      // Prop name
      ['with name check', { props: { name } }],
      ['with name unknown', { props: { name: 'unknown' } }],
      // Prop size
      ...iconSizes.map((size): Showcase => [`with size ${size}`, { props: { name, size } }]),
      ['with size unknown', { props: { name, size: 'xxl' } }],
      // Prop color
      ['with color empty', { props: { name, color: '  ' } }],
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { name, color } }]),
      ['with color custom token', { props: { name, color: 'custom' } }],
      ['with color not a token', { props: { name, color: '#db2777' } }],
      // Prop stroke
      ['with stroke 2', { props: { name, stroke: 2 } }],
      ['with stroke 1.5', { props: { name, stroke: 1.5 } }],
      ['with stroke numeric string', { props: { name, stroke: '3' } }],
      ['with stroke 0', { props: { name, stroke: 0 } }],
      ['with stroke negative', { props: { name, stroke: -1 } }],
      ['with stroke not a number', { props: { name, stroke: 'thick' } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'icon', nodes: ['root'], render: viewIcon, kept: { root: iconAttrsExclude } })
    attrsTests({ name: 'icon', render: viewIcon, kept: iconAttrsExclude })

    // Behavior announcements
    it('is hidden from screen readers without a name', async () => {
      const root = await renderRoot({})

      expect(root.getAttribute('aria-hidden')).toBe('true')
      expect(root.hasAttribute('role')).toBe(false)
    })

    it.each([
      ['aria-label', { 'aria-label': 'Done' }],
      ['aria-labelledby', { 'aria-labelledby': 'label' }],
      ['an aria-label from ui.root', { ui: { root: () => ({ 'aria-label': 'Done' }) } }],
    ])('is an image with %s', async (_, props) => {
      const root = await renderRoot(props)

      expect(root.getAttribute('role')).toBe('img')
      expect(root.hasAttribute('aria-hidden')).toBe(false)
    })
  })
})
