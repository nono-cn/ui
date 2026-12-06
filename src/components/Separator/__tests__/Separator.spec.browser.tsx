import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { type FunctionalComponent, h, type VNodeChild } from 'vue'
import {
  Separator,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  themeColors,
} from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const separatorRootProps = vi.hoisted(() => vi.fn())

vi.mock('@ui-sdk/vue/separator', async (importOriginal) => {
  const { Separator: SeparatorRoot } =
    await importOriginal<typeof import('@ui-sdk/vue/separator')>()
  const Spy: FunctionalComponent = (props, { slots }) => {
    separatorRootProps(props)

    return h(SeparatorRoot, props, slots)
  }

  return { Separator: Spy }
})

const colors = [...themeColors, '#db2777']
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["orientation 'diagonal'", { orientation: 'diagonal' }],
  ["type 'wavy'", { type: 'wavy' }],
  ["size 'xxl'", { size: 'xxl' }],
  ["position 'top'", { position: 'top', label: 'Label' }],
]

const horizontal = (separator: VNodeChild) => <div style="width: 12rem">{separator}</div>
const vertical = (separator: VNodeChild) => (
  <div style="display: flex; height: 3rem">{separator}</div>
)

const view = (props: Record<string, unknown>) => <Separator label="Label" {...props} />

describe('Separator', () => {
  showcase({
    stories: {
      ...Object.fromEntries(
        separatorTypes.map((type) => [
          `Type ${type}`,
          () =>
            colors.map((color) => (
              <Part name={color} caption>
                {horizontal(<Separator type={type} color={color} />)}
              </Part>
            )),
        ]),
      ),
      'Horizontal sizes': () =>
        separatorSizes.map((size) => (
          <Part name={size} caption>
            {horizontal(<Separator size={size} />)}
          </Part>
        )),
      'Vertical sizes': () =>
        separatorSizes.map((size) => (
          <Part name={size} caption>
            {vertical(<Separator orientation="vertical" size={size} />)}
          </Part>
        )),
      Positions: () =>
        separatorPositions.map((position) => (
          <Part name={position} caption>
            {horizontal(<Separator label="Label" position={position} />)}
          </Part>
        )),
      Label: () => [
        <Part name="label prop" caption>
          {horizontal(<Separator label="Label" />)}
        </Part>,
        <Part name="default slot" caption>
          {horizontal(
            <Separator>
              <strong>Slot</strong>
            </Separator>,
          )}
        </Part>,
        <Part name="label + default slot" caption>
          {horizontal(<Separator label="Label">Slot</Separator>)}
        </Part>,
        <Part name="vertical" caption>
          {vertical(<Separator orientation="vertical" label="Or" />)}
        </Part>,
      ],
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            {horizontal(<Separator {...props} />)}
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({
        name: 'separator',
        nodes: ['root', 'label'],
        render: view,
        kept: { root: ['role'] },
      })
    })

    describe('decorative', () => {
      it('reaches SeparatorRoot as true by default', async () => {
        await render(() => view({}))

        expect(separatorRootProps).toHaveBeenLastCalledWith(
          expect.objectContaining({ decorative: true }),
        )
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'separator', render: view, kept: ['role'] })
  })
})
