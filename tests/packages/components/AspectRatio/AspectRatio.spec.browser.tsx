import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { AspectRatio, type AspectRatioProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="aspect-ratio-root"]'

const viewAspectRatio = (props: Record<string, unknown> = {}) => <AspectRatio {...props} />

const ratioVariable = () => (one(ROOT) as HTMLElement).style.getPropertyValue('--aspect-ratio')

const expectSameLook = async (props: Record<string, unknown>, expected: AspectRatioProps) => {
  const actual = (await render(viewAspectRatio(props))).container
  const reference = (await render(viewAspectRatio({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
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
      beforeEach(async () => {
        await render(AspectRatio)
      })

      it('it is a div', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('it is a positioning context for its content', () => {
        expect(one(ROOT)).toHaveClass('relative')
      })
    })
  })

  describe('Prop ratio', () => {
    describe('with ratio 1', () => {
      it.each([1, undefined])('it sets --aspect-ratio to 1 with %s', async (ratio) => {
        await render(viewAspectRatio({ ratio }))
        expect(ratioVariable()).toBe('1')
      })
    })

    describe('with ratio 16 / 9', () => {
      it('it sets --aspect-ratio to 1.7777777777777777', async () => {
        await render(viewAspectRatio({ ratio: 16 / 9 }))
        expect(ratioVariable()).toBe('1.7777777777777777')
      })
    })

    describe('with ratio not positive', () => {
      it.each([0, -1])('it looks like 1 with %s', async (ratio) => {
        await expectSameLook({ ratio }, { ratio: 1 })
      })
    })

    describe('with ratio not finite', () => {
      it.each([Infinity, NaN, '16 / 9'])('it looks like 1 with %s', async (ratio) => {
        await expectSameLook({ ratio }, { ratio: 1 })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('the slot content shows inside the box', async () => {
        await render(() => <AspectRatio>{{ default: () => <b>Content</b> }}</AspectRatio>)
        expect(one(ROOT)!.querySelector('b')).toHaveTextContent('Content')
      })
    })
  })
})
