import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref } from 'vue'
import { Chip, chipPositions, chipSizes, themeColors } from '@nono/ui'
import { chip } from '@/components/Chip/anatomy'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const INDICATOR = '[data-ui="chip-indicator"]'

const content = { default: slot('', 'rounded-full', 's') }

const viewChip = (props: Record<string, unknown> = {}) => (
  <Chip {...props}>{{ default: slot('default') }}</Chip>
)

describe('Chip', () => {
  describe('showcases', () => {
    snapshotShowcases(Chip, [
      // Default
      ['every chip', { slots: content }],
      // Text
      ['with text', { props: { text: '99+' }, slots: content }],
      ['with text zero', { props: { text: 0 }, slots: content }],
      ['with text empty', { props: { text: '' }, slots: content }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { color }, slots: content },
      ]),
      ['with color custom token', { props: { color: 'custom' }, slots: content }],
      ['with color not a token', { props: { color: '#db2777' }, slots: content }],
      // Size
      ...chipSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { size }, slots: content },
      ]),
      ['with size unknown', { props: { size: 'xxl' }, slots: content }],
      ...chipSizes.map((size): Showcase => [
        `with size ${size} and text`,
        { props: { size, text: 3 }, slots: content },
      ]),
      // Position
      ...chipPositions.map((position): Showcase => [
        `with position ${position}`,
        { props: { position }, slots: content },
      ]),
      ['with position unknown', { props: { position: 'center' }, slots: content }],
      // Show
      ['with show', { props: { show: true }, slots: content }],
      ['without show', { props: { show: false }, slots: content }],
      // Inset
      ...chipPositions.map((position): Showcase => [
        `with inset and position ${position}`,
        { props: { position, inset: true }, slots: content },
      ]),
      // Slots
      ['with default slot', { slots: content }],
      ['without default slot', {}],
      ['with indicator slot', { slots: { ...content, indicator: slotDot('!') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'chip', nodes: ['root', 'content', 'indicator'], render: viewChip })
    attrsTests({ name: 'chip', render: viewChip })

    it('removes the indicator and adds it back when show changes', async () => {
      const show = ref(true)
      const screen = await render(() => viewChip({ show: show.value }))
      const indicator = () => screen.container.querySelector(INDICATOR)

      show.value = false
      await expect.poll(indicator).toBeNull()

      show.value = true
      await expect.poll(indicator).not.toBeNull()
    })
  })

  describe('anatomy', () => {
    it('indicator shows by default', () => {
      expect(chip({ id: 'chip' }).get().show).toBe(true)
    })
  })
})
