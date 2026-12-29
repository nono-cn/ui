import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  Button,
  ButtonGroup,
  buttonGroupAttrsExclude,
  buttonGroupOrientations,
  buttonGroupSizes,
  type ButtonGroupProps,
} from '@nono/ui'
import { ButtonGroupRoot } from '@/components/ButtonGroup/anatomy'
import { all, one } from '@test/shared/dom'
import { buttonLook, look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { forceStates } from '@test/shared/states'
import { expectStyle, radius, topmostAt } from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-group-root"]'
const BUTTON = '[data-ui="button-root"]'
const FOCUSED = '[data-force="focus"]'

const viewButtonGroup = (props: Record<string, unknown> = {}) => (
  <ButtonGroup {...props}>
    <Button label="Copy" />
    <Button label="Paste" />
  </ButtonGroup>
)

const viewThreeButtons = (props: ButtonGroupProps) => (
  <ButtonGroup {...props}>
    <Button label="Copy" />
    <Button label="Paste as text" />
    <Button icon="trash2" />
  </ButtonGroup>
)

const neighbours = () => {
  const boxes = all(BUTTON).map((button) => button.getBoundingClientRect())
  return boxes.slice(1).map((next, index) => ({ box: boxes[index]!, next }))
}

const borderWidth = () => parseFloat(getComputedStyle(one(BUTTON)!).borderTopWidth)

const expectRadii = (first: string, last: string) => {
  expectStyle(`${BUTTON}:first-child`, { borderRadius: first })
  expectStyle(`${BUTTON}:nth-child(2)`, { borderRadius: '0' })
  expectStyle(`${BUTTON}:last-child`, { borderRadius: last })
}

const expectSameLook = async (props: Record<string, unknown>, expected: ButtonGroupProps) => {
  const actual = (await render(viewButtonGroup(props))).container
  const reference = (await render(viewButtonGroup({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

describe('ButtonGroup', () => {
  describe('Ui', () => {
    uiTests({
      name: 'button-group',
      nodes: ['root'],
      render: viewButtonGroup,
      kept: { root: buttonGroupAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'button-group', render: viewButtonGroup, kept: buttonGroupAttrsExclude })
  })

  describe('Reactivity', () => {
    reactivityTests({
      render: viewButtonGroup,
      changes: { size: ['sm', 'lg'], orientation: ['horizontal', 'vertical'] },
    })
  })

  describe('Base', () => {
    describe('every button group', () => {
      it('it is a div', async () => {
        await render(viewButtonGroup())
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it.each(buttonGroupOrientations)(
        'it sits in a line of text, as wide as its buttons, with orientation %s',
        async (orientation) => {
          await render(viewButtonGroup({ orientation }))
          expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
        },
      )

      it.each([
        { orientation: 'horizontal', before: '100%', after: '-100%' },
        { orientation: 'vertical', before: '0 100%', after: '0 -100%' },
      ] as const)(
        'a button with keyboard focus rises above its neighbours, with orientation $orientation',
        async ({ orientation, before, after }) => {
          // Only a pixel of them overlaps: moving the neighbours over the button shows which is in front.
          await render(() => (
            <ButtonGroup orientation={orientation}>
              <Button label="Copy" style={{ translate: before }} />
              <Button label="Cut" data-force="focus" />
              <Button label="Paste" style={{ translate: after }} />
            </ButtonGroup>
          ))
          expect(one(FOCUSED)).not.toContainElement(topmostAt(FOCUSED))
          await forceStates()
          expect(one(FOCUSED)).toContainElement(topmostAt(FOCUSED))
        },
      )
    })
  })

  describe('Prop size', () => {
    describe('with size', () => {
      it.each(buttonGroupSizes)('every button in it has size %s', async (size) => {
        await render(viewButtonGroup({ size }))
        const looks = all(BUTTON).map(look)
        const expected = await buttonLook({ label: 'Copy', size })
        expect(looks).toEqual([expected, expected])
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })
  })

  describe('Prop orientation', () => {
    describe('with orientation', () => {
      it('ButtonGroupRoot receives it', async () => {
        await render(viewButtonGroup({ orientation: 'vertical' }))
        expect(received(ROOT, ButtonGroupRoot)).toMatchObject({
          props: { orientation: 'vertical' },
        })
      })
    })

    describe('with orientation horizontal', () => {
      beforeEach(async () => {
        await render(viewThreeButtons({ orientation: 'horizontal' }))
      })

      it('its buttons sit in a row', () => {
        expect(neighbours()).toHaveLength(2)
        for (const { box, next } of neighbours()) {
          expect(next.top).toBeCloseTo(box.top, 1)
          expect(next.left).toBeGreaterThan(box.left)
        }
      })

      it('its buttons overlap by their border', () => {
        expect(borderWidth()).toBeGreaterThan(0)
        for (const { box, next } of neighbours()) {
          expect(box.right - next.left).toBeCloseTo(borderWidth(), 1)
        }
      })

      it('only the outer corners of the row are rounded', () => {
        const md = radius('md')
        expectRadii(`${md} 0 0 ${md}`, `0 ${md} ${md} 0`)
      })

      it('only the outer corners of the row are rounded, also from right to left', () => {
        const md = radius('md')
        one(ROOT)!.parentElement!.setAttribute('dir', 'rtl')
        expectRadii(`0 ${md} ${md} 0`, `${md} 0 0 ${md}`)
      })
    })

    describe('with orientation vertical', () => {
      beforeEach(async () => {
        await render(viewThreeButtons({ orientation: 'vertical' }))
      })

      it('its buttons sit in a column', () => {
        expect(neighbours()).toHaveLength(2)
        for (const { box, next } of neighbours()) {
          expect(next.left).toBeCloseTo(box.left, 1)
          expect(next.top).toBeGreaterThan(box.top)
        }
      })

      it('every button is as wide as the widest, also one with only an icon', () => {
        for (const { box, next } of neighbours()) {
          expect(next.width).toBeCloseTo(box.width, 1)
        }
      })

      it('its buttons overlap by their border', () => {
        expect(borderWidth()).toBeGreaterThan(0)
        for (const { box, next } of neighbours()) {
          expect(box.bottom - next.top).toBeCloseTo(borderWidth(), 1)
        }
      })

      it('only the outer corners of the column are rounded', () => {
        const md = radius('md')
        expectRadii(`${md} ${md} 0 0`, `0 0 ${md} ${md}`)
      })
    })

    describe('with orientation unknown', () => {
      it.each(['diagonal', undefined])('it looks like horizontal with %s', async (orientation) => {
        await expectSameLook({ orientation }, { orientation: 'horizontal' })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('its buttons show in the button group, with nothing around them', async () => {
        await render(viewButtonGroup())
        expect(all(BUTTON)).toHaveLength(2)
        expect(all(`${ROOT} > *`)).toEqual(all(BUTTON))
      })
    })

    describe('with default slot and one button', () => {
      it.each(buttonGroupOrientations)(
        'all its corners stay rounded, with orientation %s',
        async (orientation) => {
          await render(() => (
            <ButtonGroup orientation={orientation}>
              <Button label="Copy" />
            </ButtonGroup>
          ))
          expectStyle(BUTTON, { borderRadius: radius('md') })
        },
      )
    })
  })
})
