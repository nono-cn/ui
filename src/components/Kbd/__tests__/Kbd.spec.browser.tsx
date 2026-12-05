import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref } from 'vue'
import { Kbd, kbdSizes, kbdVariantNames, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const ROOT = '[data-ui="kbd-root"]'

const colors = [...themeColors, '#db2777']
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["variant 'ghost'", { variant: 'ghost' }],
  ["size 'xl'", { size: 'xl' }],
  ["color ''", { color: '' }],
]

const view = (props: Record<string, unknown>) => <Kbd shortcut="mod+k" {...props} />

async function renderKbd(props: () => Record<string, unknown> = () => ({})) {
  const screen = await render(() => view(props()))

  return { root: () => screen.container.querySelector(ROOT) }
}

describe('Kbd', () => {
  showcase({
    stories: {
      ...Object.fromEntries(
        kbdVariantNames.map((variant) => [
          `Variant ${variant}`,
          () =>
            colors.map((color) => (
              <Part name={color} caption>
                <Kbd shortcut="mod+k" variant={variant} color={color} />
              </Part>
            )),
        ]),
      ),
      Sizes: () =>
        kbdSizes.map((size) => (
          <Part name={size} caption>
            <Kbd shortcut="mod+k" size={size} />
          </Part>
        )),
      'Default slot': () => (
        <Part name="default slot">
          <Kbd>Esc</Kbd>
        </Part>
      ),
      'Shortcut + default slot': () => (
        <Part name="shortcut + default slot">
          <Kbd shortcut="mod+k">Esc</Kbd>
        </Part>
      ),
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <Kbd shortcut="mod+k" {...props} />
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({ name: 'kbd', nodes: ['root'], render: view })
    })

    describe('shortcut', () => {
      it('updates the text when shortcut changes', async () => {
        const expected = await renderKbd(() => ({ shortcut: 'shift+a' }))
        const shortcut = ref('mod+k')
        const { root } = await renderKbd(() => ({ shortcut: shortcut.value }))

        shortcut.value = 'shift+a'

        await expect.poll(() => root()?.textContent).toBe(expected.root()?.textContent)
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'kbd', render: view })
  })
})
