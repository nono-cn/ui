import { partAttrs } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
import { Icon, iconAttrsExclude, iconSizes, themeColors } from '@nono/ui'
import { icon } from '@/components/Icon/anatomy'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const name = 'check'

const rootAttrs = (props: { ariaLabel?: string; ariaLabelledby?: string }) =>
  partAttrs(icon({ id: 'icon' }).part('root', props))

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

describe('Icon', () => {
  describe('showcases', () => {
    snapshotShowcases(Icon, [
      // Default
      ['every icon', { props: { name } }],
      // Name
      ['with name check', { props: { name } }],
      ['with name unknown', { props: { name: 'unknown' } }],
      // Size
      ...iconSizes.map((size): Showcase => [`with size ${size}`, { props: { name, size } }]),
      ['with size unknown', { props: { name, size: 'xxl' } }],
      // Color
      ['with color empty', { props: { name, color: '  ' } }],
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { name, color } }]),
      ['with color custom token', { props: { name, color: 'custom' } }],
      ['with color not a token', { props: { name, color: '#db2777' } }],
      // Stroke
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
