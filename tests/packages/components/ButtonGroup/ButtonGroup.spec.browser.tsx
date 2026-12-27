import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Button, ButtonGroup, buttonGroupAttrsExclude, type ButtonGroupProps } from '@nono/ui'
import { ButtonGroupRoot } from '@/components/ButtonGroup/anatomy'
import { all, one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-group-root"]'
const BUTTON = '[data-ui="button-root"]'

const viewButtonGroup = (props: Record<string, unknown> = {}) => (
  <ButtonGroup {...props}>
    <Button label="Copy" />
    <Button label="Paste" />
  </ButtonGroup>
)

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
    })
  })

  describe('Prop size', () => {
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
        expect(received(ROOT, ButtonGroupRoot)).toMatchObject({ orientation: 'vertical' })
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

    describe('with default slot of a loop and a condition', () => {
      it('the 4 buttons show, in that order', async () => {
        const can = { undo: false, redo: true }
        await render(() => (
          <ButtonGroup>
            <Button label="Copy" />
            {['Cut', 'Paste'].map((label) => (
              <Button key={label} label={label} />
            ))}
            {can.undo && <Button label="Undo" />}
            {can.redo && <Button label="Redo" />}
          </ButtonGroup>
        ))
        expect(all(BUTTON).map((button) => button.textContent)).toEqual([
          'Copy',
          'Cut',
          'Paste',
          'Redo',
        ])
      })
    })

    describe('with default slot of anything else', () => {
      it('only that button shows', async () => {
        await render(() => (
          <ButtonGroup>
            Text
            <p>Element</p>
            <span>
              <Button label="Cut" />
            </span>
            <Button label="Copy" />
          </ButtonGroup>
        ))
        expect(one(ROOT)!.textContent).toBe('Copy')
        expect(all(`${ROOT} > *`)).toEqual(all(BUTTON))
      })
    })
  })
})
