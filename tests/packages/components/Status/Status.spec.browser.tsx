import { partAttrs } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
import { iconAttrsExclude, Status, statusAttrsExclude, statusSizes, themeColors } from '@nono/ui'
import { status } from '@/components/Status/anatomy'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const dot = () => (
  <span
    style={{
      display: 'inline-block',
      width: '0.5em',
      height: '0.5em',
      borderRadius: '50%',
      background: 'white',
    }}
  />
)

const rootAttrs = (props: { ariaLabel?: string; ariaLabelledby?: string }) =>
  partAttrs(status({ id: 'status' }).part('root', props))

const viewStatus = (props: Record<string, unknown> = {}) => <Status pulse icon="check" {...props} />

describe('Status', () => {
  describe('showcases', () => {
    snapshotShowcases(Status, [
      // Default
      ['every status', {}],
      // Color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { color } }]),
      ['with color custom token', { props: { color: 'custom' } }],
      ['with color not a token', { props: { color: '#db2777' } }],
      // Size
      ...statusSizes.map((size): Showcase => [`with size ${size}`, { props: { size } }]),
      ['with size unknown', { props: { size: 'xxl' } }],
      // Pulse
      ['with pulse', { props: { pulse: true } }],
      ['without pulse', { props: { pulse: false } }],
      // Icon
      ['with icon', { props: { icon: 'check', size: 'xl' } }],
      ['with icon empty', { props: { icon: '', size: 'xl' } }],
      // Slots
      ['with default slot', { props: { icon: 'check', size: 'xl' }, slots: { default: dot } }],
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
  })

  describe('anatomy', () => {
    it('root is hidden without a label', () => {
      const attrs = rootAttrs({})

      expect(attrs['aria-hidden']).toBe('true')
      expect(attrs.role).toBeUndefined()
    })

    it.each([
      ['aria-label', { ariaLabel: 'Done' }, 'Done'],
      ['aria-labelledby', { ariaLabelledby: 'label' }, 'label'],
    ])('root is an image named by %s', (attribute, props, value) => {
      const attrs = rootAttrs(props)

      expect(attrs.role).toBe('img')
      expect(attrs['aria-hidden']).toBeUndefined()
      expect(attrs[attribute]).toBe(value)
    })
  })
})
