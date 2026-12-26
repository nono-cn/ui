import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Separator, separatorAttrsExclude, type SeparatorProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="separator-root"]'
const LABEL = '[data-ui="separator-label"]'

const viewSeparator = (props: Record<string, unknown> = {}) => <Separator label="or" {...props} />

const expectSameLook = async (props: Record<string, unknown>, expected: SeparatorProps) => {
  const actual = (await render(viewSeparator(props))).container
  const reference = (await render(viewSeparator({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

describe('Separator', () => {
  describe('Ui', () => {
    uiTests({
      name: 'separator',
      nodes: ['root', 'label'],
      render: viewSeparator,
      kept: { root: separatorAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'separator', render: viewSeparator, kept: separatorAttrsExclude })
  })

  describe('Reactivity', () => {
    reactivityTests({
      render: viewSeparator,
      changes: { orientation: ['horizontal', 'vertical'], decorative: [true, false] },
    })
  })

  describe('Base', () => {
    describe('every separator', () => {
      beforeEach(async () => {
        await render(Separator)
      })

      it('it is a div', () => {
        expect(one(ROOT)!.localName).toBe('div')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Separator, { props: { label: 'or' } })
      })

      it('the label is a span that shows or', () => {
        expect(one(LABEL)!.localName).toBe('span')
        expect(one(LABEL)).toHaveTextContent(/^or$/)
        expect(one(ROOT)).toContainElement(one(LABEL) as HTMLElement)
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (label) => {
        await render(Separator, { props: { label } })
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop orientation', () => {
    describe('with orientation horizontal', () => {
      beforeEach(async () => {
        await render(Separator, { props: { orientation: 'horizontal' } })
      })

      it('it is marked horizontal', () => {
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'horizontal')
      })
    })

    describe('with orientation vertical', () => {
      beforeEach(async () => {
        await render(Separator, { props: { orientation: 'vertical' } })
      })

      it('it is marked vertical', () => {
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'vertical')
      })
    })

    describe('with orientation unknown', () => {
      it.each(['diagonal', undefined])('it looks like horizontal with %s', async (orientation) => {
        await expectSameLook({ orientation }, { orientation: 'horizontal' })
      })
    })
  })

  describe('Prop decorative', () => {
    describe('with decorative', () => {
      it.each([true, undefined])('screen readers skip the line with %s', async (decorative) => {
        await render(Separator, { props: { decorative } })
        expect(one(ROOT)).toHaveAttribute('role', 'none')
      })

      it('they still read its label', async () => {
        await render(Separator, { props: { label: 'or' } })
        expect(one(LABEL)!.closest('[aria-hidden="true"]')).toBeNull()
      })
    })

    describe('without decorative', () => {
      beforeEach(async () => {
        await render(Separator, { props: { decorative: false } })
      })

      it('it is announced as a separator', () => {
        expect(one(ROOT)).toHaveAttribute('role', 'separator')
      })

      it('it is announced with its orientation', () => {
        expect(one(ROOT)).toHaveAttribute('aria-orientation', 'horizontal')
      })
    })

    describe('without decorative and with label', () => {
      beforeEach(async () => {
        await render(Separator, { props: { decorative: false, label: 'or' } })
      })

      it('it is named by its label', () => {
        expect(one(ROOT)).toHaveAttribute('aria-label', 'or')
      })
    })

    describe('without decorative and with orientation vertical', () => {
      beforeEach(async () => {
        await render(Separator, { props: { decorative: false, orientation: 'vertical' } })
      })

      it('it is announced with its orientation', () => {
        expect(one(ROOT)).toHaveAttribute('aria-orientation', 'vertical')
      })
    })
  })

  describe('Prop type', () => {
    describe('with type unknown', () => {
      it.each(['double', undefined])('it looks like solid with %s', async (type) => {
        await expectSameLook({ type }, { type: 'solid' })
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like sm with %s', async (size) => {
        await expectSameLook({ size }, { size: 'sm' })
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '  ', '#db2777', 'missing'])(
        'its line is in the border color with %j',
        async (color) => {
          await render(() => <div style="--border: rgb(1, 2, 3)">{viewSeparator({ color })}</div>)
          expect(getComputedStyle(one(ROOT)!).borderTopColor).toBe('rgb(1, 2, 3)')
        },
      )
    })
  })

  describe('Prop position', () => {
    describe('with position unknown', () => {
      it.each(['left', undefined])('it looks like center with %s', async (position) => {
        await expectSameLook({ position }, { position: 'center' })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<SeparatorProps>([{ label: 'or' }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Separator {...props}>{{ default: () => <b>Slot</b> }}</Separator>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })
})
