import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { AspectRatio } from '@nono/ui'
import { AspectRatioRoot } from '@/components/AspectRatio/anatomy'
import { one } from '@test/shared/dom'
import { boxOf, expectCovers, expectSquare, expectStyle } from '@test/shared/styles'
import { attrsTest, uiTest } from '@test/shared/ui'

const ROOT = '[data-ui="aspect-ratio-root"]'

const viewAspectRatio = (props: Record<string, unknown> = {}) => <AspectRatio {...props} />

const expectRatio = (selector: string, ratio: number) => {
  const { width, height } = boxOf(selector)
  expect(width / height, `width / height of ${selector}`).toBeCloseTo(ratio, 2)
}

const expectLooksLike1 = async (ratio: unknown) => {
  const actual = (await render(viewAspectRatio({ ratio }))).container
  const square = (await render(viewAspectRatio({ ratio: 1 }))).container
  expect(actual.innerHTML).toBe(square.innerHTML)
}

describe('AspectRatio', () => {
  describe('Base', () => {
    describe('every aspect ratio', () => {
      it('it is a div', async () => {
        await render(AspectRatio, { props: { ratio: 16 / 9 } })
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('its height follows its ratio', async () => {
        await render(AspectRatio, { props: { ratio: 16 / 9 } })
        expectStyle(ROOT, { aspectRatio: 'var(--aspect-ratio)' })
      })

      it('it keeps its ratio when its content is taller, letting it overflow', async () => {
        await render(() => (
          <AspectRatio ratio={16 / 9} style="width: 160px">
            <b style="display: block; height: 200px" />
          </AspectRatio>
        ))
        expectRatio(ROOT, 16 / 9)
        expect(one(ROOT)).toHaveStyle({ overflow: 'visible' })
      })

      it('it keeps its ratio beside a taller sibling in a flex row', async () => {
        await render(() => (
          <div style="display: flex">
            <AspectRatio ratio={16 / 9} style="width: 160px" />
            <div style="height: 200px" />
          </div>
        ))
        expectRatio(ROOT, 16 / 9)
      })

      it('it does not shrink in a flex container', async () => {
        await render(AspectRatio, { props: { ratio: 16 / 9 } })
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })

      it('it is a positioning context for its content', async () => {
        await render(() => (
          <AspectRatio ratio={16 / 9} style="width: 160px">
            <b style="position: absolute; inset: 0" />
          </AspectRatio>
        ))
        expectCovers(`${ROOT} > b`, ROOT)
      })
    })
  })

  describe('Prop ratio', () => {
    describe('with ratio 1', () => {
      it.each([1, undefined])('it is as tall as it is wide with %s', async (ratio) => {
        await render(AspectRatio, { props: { ratio } })
        expectSquare(ROOT)
      })
    })

    describe('with ratio 16 / 9', () => {
      beforeEach(async () => {
        await render(AspectRatio, { props: { ratio: 16 / 9 } })
      })

      it('it sets --aspect-ratio to 1.7777777777777777', () => {
        const { style } = one(ROOT) as HTMLElement
        expect(style.getPropertyValue('--aspect-ratio')).toBe('1.7777777777777777')
      })

      it('its height is 9/16 of its width', () => {
        expectRatio(ROOT, 16 / 9)
      })
    })

    describe('with ratio not positive', () => {
      it.each([0, -1])('it looks like 1 with %s', async (ratio) => {
        await expectLooksLike1(ratio)
      })
    })

    describe('with ratio not finite', () => {
      it.each([Infinity, NaN, '16 / 9'])('it looks like 1 with %s', async (ratio) => {
        await expectLooksLike1(ratio)
      })
    })
  })

  describe('Prop ui', () => {
    describe('with ui', () => {
      uiTest({ name: 'aspect-ratio', nodes: { root: [AspectRatioRoot] }, render: viewAspectRatio })
    })
  })

  describe('Attrs', () => {
    describe('with attrs', () => {
      attrsTest({ name: 'aspect-ratio', render: viewAspectRatio })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('the box shows the slot', async () => {
        await render(() => <AspectRatio>{{ default: () => <b>Slot</b> }}</AspectRatio>)
        expect(one(ROOT)!.innerHTML).toBe('<b>Slot</b>')
      })
    })
  })
})
