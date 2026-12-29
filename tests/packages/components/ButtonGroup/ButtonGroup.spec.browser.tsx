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
import { boxOf, expectStyle, radius } from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-group-root"]'
const BUTTON = '[data-ui="button-root"]'
const FIRST = `${BUTTON}:first-child`
const SECOND = `${BUTTON}:nth-child(2)`
const LAST = `${BUTTON}:last-child`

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

const expectRadii = (first: string, last: string) => {
  expectStyle(FIRST, { borderRadius: first })
  expectStyle(SECOND, { borderRadius: '0' })
  expectStyle(LAST, { borderRadius: last })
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

      it('it sits in a line of text, as wide as its buttons', async () => {
        await render(viewButtonGroup())
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
      })

      it('a button with keyboard focus rises above its neighbours', async () => {
        await render(() => (
          <ButtonGroup>
            <Button label="Copy" data-force="focus" />
            <Button label="Paste" />
          </ButtonGroup>
        ))
        await forceStates()
        expect(one(FIRST)).toHaveStyle({ zIndex: '1' })
        expect(one(LAST)).toHaveStyle({ zIndex: 'auto' })
      })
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
        expect(one(ROOT)).toHaveStyle({ flexDirection: 'row' })
      })

      it('its buttons overlap by their border', () => {
        expect(boxOf(FIRST).right - boxOf(SECOND).left).toBeCloseTo(1, 1)
        expect(boxOf(SECOND).right - boxOf(LAST).left).toBeCloseTo(1, 1)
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
        expect(one(ROOT)).toHaveStyle({ flexDirection: 'column' })
      })

      it('every button is as wide as the widest, also one with only an icon', () => {
        for (const button of all(BUTTON)) {
          expect(button).toHaveStyle({ minWidth: '100%' })
        }
      })

      it('its buttons overlap by their border', () => {
        expect(boxOf(FIRST).bottom - boxOf(SECOND).top).toBeCloseTo(1, 1)
        expect(boxOf(SECOND).bottom - boxOf(LAST).top).toBeCloseTo(1, 1)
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
