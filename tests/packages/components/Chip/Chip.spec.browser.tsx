import { describe } from 'vitest'
import { Chip, chipPositions, chipSizes, themeColors } from '@nono/ui'
import { reactivityTests } from '@test/shared/reactivity'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const content = { default: slot('', 'rounded-full', 's') }

const viewChip = (props: Record<string, unknown> = {}) => (
  <Chip {...props}>{{ default: slot('default') }}</Chip>
)

describe('Chip', () => {
  describe('showcases', () => {
    snapshotShowcases(Chip, [
      // Base
      ['every chip', { slots: content }],
      // Prop text
      ['with text', { props: { text: '99+' }, slots: content }],
      ['with text zero', { props: { text: 0 }, slots: content }],
      ['with text empty', { props: { text: '' }, slots: content }],
      // Prop color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { color }, slots: content },
      ]),
      ['with color custom token', { props: { color: 'custom' }, slots: content }],
      ['with color not a token', { props: { color: '#db2777' }, slots: content }],
      // Prop size
      ...chipSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { size }, slots: content },
      ]),
      ['with size unknown', { props: { size: 'xxl' }, slots: content }],
      ...chipSizes.map((size): Showcase => [
        `with size ${size} and text`,
        { props: { size, text: 3 }, slots: content },
      ]),
      // Prop position
      ...chipPositions.map((position): Showcase => [
        `with position ${position}`,
        { props: { position }, slots: content },
      ]),
      ['with position unknown', { props: { position: 'center' }, slots: content }],
      // Prop show
      ['with show', { props: { show: true }, slots: content }],
      ['without show', { props: { show: false }, slots: content }],
      // Prop inset
      ...chipPositions.map((position): Showcase => [
        `with inset and position ${position}`,
        { props: { position, inset: true }, slots: content },
      ]),
      // Slot default
      ['with default slot', { slots: content }],
      ['without default slot', {}],
      // Slot indicator
      ['with indicator slot', { slots: { ...content, indicator: slotDot('!') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'chip', nodes: ['root', 'content', 'indicator'], render: viewChip })
    attrsTests({ name: 'chip', render: viewChip })
    reactivityTests({ render: viewChip, changes: { show: [true, false] } })
  })
})
