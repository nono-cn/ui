import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { AspectRatio } from '@nono/ui'
import { one } from '@test/shared/dom'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="aspect-ratio-root"]'

const viewAspectRatio = (props: Record<string, unknown> = {}) => <AspectRatio {...props} />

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
    })
  })

  describe('Prop ratio', () => {
    describe('with ratio not positive', () => {
      it.each([0, -1])('it looks like 1 with %s', async (ratio) => {
        const invalid = (await render(viewAspectRatio({ ratio }))).container
        const square = (await render(viewAspectRatio({ ratio: 1 }))).container
        expect(invalid.innerHTML).toBe(square.innerHTML)
      })
    })

    describe('with ratio not finite', () => {
      it.each([Infinity, NaN, '16 / 9'])('it looks like 1 with %s', async (ratio) => {
        const invalid = (await render(viewAspectRatio({ ratio }))).container
        const square = (await render(viewAspectRatio({ ratio: 1 }))).container
        expect(invalid.innerHTML).toBe(square.innerHTML)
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
