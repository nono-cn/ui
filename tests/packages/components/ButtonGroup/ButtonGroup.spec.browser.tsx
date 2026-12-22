import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import {
  Button,
  ButtonGroup,
  buttonGroupAttrsExclude,
  type ButtonGroupSize,
  type ButtonSize,
} from '@nono/ui'
import { all, one } from '@test/shared/dom'
import { buttonLook, look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-group-root"]'
const BUTTON = '[data-ui="button-root"]'

const viewButtonGroup = (props: Record<string, unknown> = {}, buttonSize?: ButtonSize) => (
  <ButtonGroup {...props}>
    <Button label="Copy" size={buttonSize} />
    <Button label="Paste" size={buttonSize} />
  </ButtonGroup>
)

const expectButtonSize = async (size: ButtonGroupSize) => {
  const looks = all(BUTTON).map(look)
  const alone = await buttonLook({ label: 'Copy', size })
  expect(looks).toEqual([alone, alone])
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
      beforeEach(async () => {
        await render(viewButtonGroup())
      })

      it('it is a div announced as a group, marked with its orientation', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
        expect(one(ROOT)).toHaveAttribute('role', 'group')
        expect(one(ROOT)).toHaveAttribute('data-orientation')
      })

      it('a button with keyboard focus rises above its neighbours', async () => {
        await userEvent.tab()

        const [first, second] = all(BUTTON)
        expect(document.activeElement).toBe(first)
        expect(one(ROOT)).toHaveClass('relative', '*:focus-visible:z-1')
        expect(getComputedStyle(first!).zIndex).toBe('1')
        expect(getComputedStyle(second!).zIndex).toBe('auto')
      })
    })
  })

  describe('Prop size', () => {
    describe('with size xs', () => {
      it('every button in it is xs', async () => {
        await render(viewButtonGroup({ size: 'xs' }))
        await expectButtonSize('xs')
      })
    })

    describe('with size sm', () => {
      it('every button in it is sm', async () => {
        await render(viewButtonGroup({ size: 'sm' }))
        await expectButtonSize('sm')
      })
    })

    describe('with size md', () => {
      it.each(['md', undefined])('every button in it is md with %s', async (size) => {
        await render(viewButtonGroup({ size }))
        await expectButtonSize('md')
      })
    })

    describe('with size lg', () => {
      it('every button in it is lg', async () => {
        await render(viewButtonGroup({ size: 'lg' }))
        await expectButtonSize('lg')
      })
    })

    describe('with size xl', () => {
      it('every button in it is xl', async () => {
        await render(viewButtonGroup({ size: 'xl' }))
        await expectButtonSize('xl')
      })
    })

    describe('with size and a button of its own size', () => {
      it("that button is lg, the group's size", async () => {
        await render(viewButtonGroup({ size: 'lg' }, 'xs'))
        await expectButtonSize('lg')
      })
    })

    describe('with size unknown', () => {
      it('every button in it is md', async () => {
        await render(viewButtonGroup({ size: 'xxl' }))
        await expectButtonSize('md')
      })
    })
  })

  describe('Prop orientation', () => {
    describe('with orientation horizontal', () => {
      describe.each(['horizontal', undefined])('with orientation %s', (orientation) => {
        beforeEach(async () => {
          await render(viewButtonGroup({ orientation }))
        })

        it('it is marked horizontal', () => {
          expect(one(ROOT)).toHaveAttribute('data-orientation', 'horizontal')
        })

        it('it is a row as wide as its buttons, which overlap by their border', () => {
          expect(one(ROOT)).toHaveClass('inline-flex', '-space-x-px')
        })

        it('only the outer corners of the row are rounded', () => {
          expect(one(ROOT)).toHaveClass('*:not-first:rounded-s-none', '*:not-last:rounded-e-none')
        })
      })
    })

    describe('with orientation vertical', () => {
      beforeEach(async () => {
        await render(viewButtonGroup({ orientation: 'vertical' }))
      })

      it('it is marked vertical', () => {
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'vertical')
      })

      it('it is a column, with its buttons overlapping by their border', () => {
        expect(one(ROOT)).toHaveClass('flex', 'flex-col', '-space-y-px')
      })

      it('only the outer corners of the column are rounded', () => {
        expect(one(ROOT)).toHaveClass('*:not-first:rounded-t-none', '*:not-last:rounded-b-none')
      })
    })

    describe('with orientation unknown', () => {
      it('it looks like horizontal', async () => {
        const unknown = (await render(viewButtonGroup({ orientation: 'diagonal' }))).container
        const horizontal = (await render(viewButtonGroup({ orientation: 'horizontal' }))).container
        expect(unknown.innerHTML).toBe(horizontal.innerHTML)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      beforeEach(async () => {
        await render(() => <ButtonGroup>{{ default: () => <b>Slot</b> }}</ButtonGroup>)
      })

      it('its content shows in the button group, with nothing around it', () => {
        expect(one(ROOT)!.innerHTML).toBe('<b>Slot</b>')
      })
    })
  })
})
