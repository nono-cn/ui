import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { AspectRatio } from '@nono/ui'
import { one } from '@test/shared/dom'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="aspect-ratio-root"]'

const viewAspectRatio = (props: Record<string, unknown> = {}) => <AspectRatio {...props} />

const expectSquare = async (ratio: unknown) => {
  const actual = (await render(viewAspectRatio({ ratio }))).container
  const square = (await render(viewAspectRatio({ ratio: 1 }))).container
  expect(actual.innerHTML).toBe(square.innerHTML)
}

describe('AspectRatio', () => {
  describe('Ui', () => {
    uiTests({ name: 'aspect-ratio', nodes: ['root'], render: viewAspectRatio })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'aspect-ratio', render: viewAspectRatio })
  })

  describe('Base', () => {
    describe('every aspect ratio', () => {
      it('it is a div', async () => {
        await render(AspectRatio)
        expect(one(ROOT)!.tagName).toBe('DIV')
      })
    })
  })

  describe('Prop ratio', () => {
    describe('with ratio 1', () => {
      it('it looks like 1 when not given', async () => {
        await expectSquare(undefined)
      })
    })

    describe('with ratio 16 / 9', () => {
      it('it sets --aspect-ratio to 1.7777777777777777', async () => {
        await render(AspectRatio, { props: { ratio: 16 / 9 } })
        const { style } = one(ROOT) as HTMLElement
        expect(style.getPropertyValue('--aspect-ratio')).toBe('1.7777777777777777')
      })
    })

    describe('with ratio not positive', () => {
      it.each([0, -1])('it looks like 1 with %s', async (ratio) => {
        await expectSquare(ratio)
      })
    })

    describe('with ratio not finite', () => {
      it.each([Infinity, NaN, '16 / 9'])('it looks like 1 with %s', async (ratio) => {
        await expectSquare(ratio)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('the slot content shows inside the box', async () => {
        await render(() => <AspectRatio>{{ default: () => <b>Slot</b> }}</AspectRatio>)
        expect(one(ROOT)!.innerHTML).toBe('<b>Slot</b>')
      })
    })
  })
})
