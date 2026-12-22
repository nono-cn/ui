import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Button, ButtonGroup, buttonGroupAttrsExclude, type ButtonSize } from '@nono/ui'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-group-root"]'

const viewButtonGroup = (props: Record<string, unknown> = {}, buttonSize?: ButtonSize) => (
  <ButtonGroup {...props}>
    <Button label="Copy" size={buttonSize} />
    <Button label="Paste" size={buttonSize} />
  </ButtonGroup>
)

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
    })
  })

  describe('Prop size', () => {
    describe('with size and a button of its own size', () => {
      it("that button is lg, the group's size", async () => {
        const own = (await render(viewButtonGroup({ size: 'lg' }, 'xs'))).container
        const lg = (await render(viewButtonGroup({ size: 'lg' }))).container
        expect(own.innerHTML).toBe(lg.innerHTML)
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewButtonGroup({ size }))).container
        const md = (await render(viewButtonGroup({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop orientation', () => {
    describe('with orientation horizontal', () => {
      it('it is marked horizontal', async () => {
        await render(viewButtonGroup({ orientation: 'horizontal' }))
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'horizontal')
      })
    })

    describe('with orientation vertical', () => {
      it('it is marked vertical', async () => {
        await render(viewButtonGroup({ orientation: 'vertical' }))
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'vertical')
      })
    })

    describe('with orientation unknown', () => {
      it.each(['diagonal', undefined])('it looks like horizontal with %s', async (orientation) => {
        const unknown = (await render(viewButtonGroup({ orientation }))).container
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
