import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Separator, separatorAttrsExclude, type SeparatorProps } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="separator-root"]'
const LABEL = '[data-ui="separator-label"]'

const viewSeparator = (props: Record<string, unknown> = {}) => <Separator label="or" {...props} />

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
        const unknown = (await render(viewSeparator({ orientation }))).container
        const horizontal = (await render(viewSeparator({ orientation: 'horizontal' }))).container
        expect(unknown.innerHTML).toBe(horizontal.innerHTML)
      })
    })
  })

  describe('Prop decorative', () => {
    describe('with decorative', () => {
      it.each([true, undefined])('it is skipped by screen readers with %s', async (decorative) => {
        await render(Separator, { props: { decorative } })
        expect(one(ROOT)).toHaveAttribute('role', 'none')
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
  })

  describe('Prop type', () => {
    describe('with type unknown', () => {
      it.each(['double', undefined])('it looks like solid with %s', async (type) => {
        const unknown = (await render(viewSeparator({ type }))).container
        const solid = (await render(viewSeparator({ type: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like sm with %s', async (size) => {
        const unknown = (await render(viewSeparator({ size }))).container
        const sm = (await render(viewSeparator({ size: 'sm' }))).container
        expect(unknown.innerHTML).toBe(sm.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe('with color missing token', () => {
      it('it falls back to neutral for its fill', async () => {
        await render(Separator, { props: { color: 'missing' } })
        expectFill(one(ROOT)!, 'separator', 'neutral')
      })
    })

    describe('with color not a token', () => {
      it.each([undefined, '', '  ', '#db2777'])(
        'it has no color variables with %j',
        async (color) => {
          await render(Separator, { props: { color } })
          const root = one(ROOT) as HTMLElement
          expect(root.style.getPropertyValue('--separator-color')).toBe('')
        },
      )
    })
  })

  describe('Prop position', () => {
    describe('with position unknown', () => {
      it.each(['top', undefined])('it looks like center with %s', async (position) => {
        const unknown = (await render(viewSeparator({ position }))).container
        const center = (await render(viewSeparator({ position: 'center' }))).container
        expect(unknown.innerHTML).toBe(center.innerHTML)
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
