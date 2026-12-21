import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { AspectRatio } from '@nono/ui'
import { one } from '@test/shared/dom'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="aspect-ratio-root"]'

const viewAspectRatio = (props: Record<string, unknown> = {}) => <AspectRatio {...props} />

const ratioOf = () => (one(ROOT) as HTMLElement).style.getPropertyValue('--aspect-ratio')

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

      it('it is a div whose height follows its ratio, set as --aspect-ratio', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
        expect(one(ROOT)).toHaveClass('aspect-(--aspect-ratio)')
      })

      it('it keeps its ratio when its content is taller, letting it overflow', () => {
        expect(one(ROOT)).toHaveClass('min-h-0')
      })

      it('it is a positioning context for its content', () => {
        expect(one(ROOT)).toHaveClass('relative')
      })
    })
  })

  describe('Prop ratio', () => {
    describe('with ratio 1', () => {
      it.each([1, undefined])('it is as tall as it is wide with %s', async (ratio) => {
        await render(AspectRatio, { props: { ratio } })
        expect(ratioOf()).toBe('1')
      })
    })

    describe('with ratio 16 / 9', () => {
      it('its height is 9/16 of its width', async () => {
        await render(AspectRatio, { props: { ratio: 16 / 9 } })
        expect(ratioOf()).toBe('1.7777777777777777')
      })
    })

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
