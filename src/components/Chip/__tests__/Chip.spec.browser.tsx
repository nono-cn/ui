import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref } from 'vue'
import { Chip, chipPositions, chipSizes, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const ROOT = '[data-ui="chip-root"]'
const CONTENT = '[data-ui="chip-content"]'
const INDICATOR = '[data-ui="chip-indicator"]'

const colors = [...themeColors, '#db2777']
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["size 'xxl'", { size: 'xxl' }],
  ["position 'middle'", { position: 'middle' }],
  ["color ''", { color: '' }],
]

const box = () => (
  <span
    style={{
      display: 'block',
      width: '2.5rem',
      height: '2.5rem',
      borderRadius: '9999px',
      background: 'light-dark(var(--neutral-300), var(--neutral-700))',
    }}
  />
)

const view = (props: Record<string, unknown>) => <Chip {...props}>{box()}</Chip>

async function renderChip(props: () => Record<string, unknown> = () => ({})) {
  const screen = await render(() => view(props()))
  const node = (selector: string) => () => screen.container.querySelector(selector)

  return { root: node(ROOT), content: node(CONTENT), indicator: node(INDICATOR) }
}

describe('Chip', () => {
  showcase({
    stories: {
      Sizes: () =>
        chipSizes.map((size) => (
          <Part name={size} caption>
            <Chip size={size}>{box()}</Chip>
          </Part>
        )),
      Positions: () =>
        chipPositions.map((position) => (
          <Part name={position} caption>
            <Chip position={position}>{box()}</Chip>
          </Part>
        )),
      Inset: () =>
        chipPositions.map((position) => (
          <Part name={position} caption>
            <Chip position={position} inset>
              {box()}
            </Chip>
          </Part>
        )),
      Standalone: () => [
        <Part name="standalone" caption>
          <Chip standalone />
        </Part>,
        <Part name="with bottom-left" caption>
          <Chip standalone position="bottom-left" />
        </Part>,
      ],
      Colors: () =>
        colors.map((color) => (
          <Part name={color} caption>
            <Chip color={color}>{box()}</Chip>
          </Part>
        )),
      Content: () => [
        <Part name="with content" caption>
          <Chip>{box()}</Chip>
        </Part>,
        <Part name="without content" caption>
          <Chip />
        </Part>,
      ],
      Hidden: () => [
        <Part name="shown" caption>
          <Chip>{box()}</Chip>
        </Part>,
        <Part name="hidden" caption>
          <Chip show={false}>{box()}</Chip>
        </Part>,
      ],
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <Chip {...props}>{box()}</Chip>
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({ name: 'chip', nodes: ['root', 'content', 'indicator'], render: view })
    })

    describe('show', () => {
      it('removes the indicator when show changes to false', async () => {
        const show = ref(true)
        const { indicator } = await renderChip(() => ({ show: show.value }))

        show.value = false

        await expect.poll(indicator).toBeNull()
      })

      it('adds the indicator back when show changes to true', async () => {
        const show = ref(false)
        const { indicator } = await renderChip(() => ({ show: show.value }))

        show.value = true

        await expect.poll(indicator).not.toBeNull()
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'chip', render: view })
  })
})
