import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { iconAttrsExclude, Status, statusAttrsExclude, statusSizes, themeColors } from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'
import { slotDot } from '@test/shared/slots'

const ROOT = '[data-ui="status-root"]'

const viewStatus = (props: Record<string, unknown> = {}) => <Status pulse icon="check" {...props} />

const renderRoot = async (props: Record<string, unknown>) => {
  const { container } = await render(() => viewStatus(props))
  return container.querySelector(ROOT)!
}

describe('Status', () => {
  describe('showcases', () => {
    snapshotShowcases(Status, [
      // Base
      ['every status', {}],
      // Prop color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { color } }]),
      ['with color custom token', { props: { color: 'custom' } }],
      ['with color not a token', { props: { color: '#db2777' } }],
      // Prop size
      ...statusSizes.map((size): Showcase => [`with size ${size}`, { props: { size } }]),
      ['with size unknown', { props: { size: 'xxl' } }],
      // Prop pulse
      ['with pulse', { props: { pulse: true } }],
      ['without pulse', { props: { pulse: false } }],
      // Prop icon
      ['with icon', { props: { icon: 'check', size: 'xl' } }],
      ['with icon empty', { props: { icon: '', size: 'xl' } }],
      // Slot default
      [
        'with default slot',
        { props: { icon: 'check', size: 'xl' }, slots: { default: slotDot('d') } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'status',
      nodes: ['root', 'ping', 'icon'],
      render: viewStatus,
      kept: { root: statusAttrsExclude, icon: iconAttrsExclude },
    })
    attrsTests({ name: 'status', render: viewStatus, kept: statusAttrsExclude })

    // Behavior announcements
    it('is hidden from screen readers without a name', async () => {
      const root = await renderRoot({})

      expect(root.getAttribute('aria-hidden')).toBe('true')
      expect(root.hasAttribute('role')).toBe(false)
    })

    it.each([
      ['aria-label', { 'aria-label': 'Online' }],
      ['aria-labelledby', { 'aria-labelledby': 'label' }],
      ['an aria-label from ui.root', { ui: { root: () => ({ 'aria-label': 'Online' }) } }],
    ])('is an image with %s', async (_, props) => {
      const root = await renderRoot(props)

      expect(root.getAttribute('role')).toBe('img')
      expect(root.hasAttribute('aria-hidden')).toBe(false)
    })
  })
})
