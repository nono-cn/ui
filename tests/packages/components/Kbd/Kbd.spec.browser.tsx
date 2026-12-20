import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Kbd, kbdSizes, kbdVariantNames, themeColors, type KbdState } from '@nono/ui'
import { reactivityTests } from '@test/shared/reactivity'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="kbd-root"]'
const TEXT = '[data-testid="text"]'

const shortcut = 'k'

const viewKbd = (props: Record<string, unknown> = {}) => <Kbd shortcut="k" {...props} />

describe('Kbd', () => {
  describe('showcases', () => {
    snapshotShowcases(Kbd, [
      // Base
      ['every kbd', { props: { shortcut } }],
      // Prop shortcut
      ['with shortcut', { props: { shortcut } }],
      ['with shortcut mod+k', { props: { shortcut: 'mod+k' } }],
      ['with shortcut empty', { props: { shortcut: '' } }],
      // Prop variant
      ...kbdVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { shortcut, variant } },
      ]),
      ['with variant unknown', { props: { shortcut, variant: 'ghost' } }],
      // Prop color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { shortcut, color } },
      ]),
      ['with color custom token', { props: { shortcut, color: 'custom' } }],
      ['with color not a token', { props: { shortcut, color: '#db2777' } }],
      // Prop size
      ...kbdSizes.map((size): Showcase => [`with size ${size}`, { props: { shortcut, size } }]),
      ['with size unknown', { props: { shortcut, size: 'xxl' } }],
      // Slot default
      ['with default slot', { slots: { default: () => 'Fn' } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'kbd', nodes: ['root'], render: viewKbd })
    attrsTests({ name: 'kbd', render: viewKbd })
    reactivityTests({ render: viewKbd, changes: { shortcut: ['k', 'j'] } })

    // Slot default
    it('passes KbdState to the default slot', async () => {
      const fallback = await render(() => <Kbd shortcut="mod+k" />)
      const text = fallback.container.querySelector(ROOT)!.textContent
      const { container } = await render(() => (
        <Kbd shortcut="mod+k">
          {{
            default: (props: KbdState) => <span data-testid="text">{props.text}</span>,
          }}
        </Kbd>
      ))

      expect(text).not.toBe('')
      expect(container.querySelector(TEXT)!.textContent).toBe(text)
    })
  })
})
