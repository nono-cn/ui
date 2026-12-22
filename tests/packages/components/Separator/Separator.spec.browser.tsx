import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  Separator,
  separatorAttrsExclude,
  type SeparatorPosition,
  type SeparatorProps,
  type SeparatorSize,
  type SeparatorType,
} from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="separator-root"]'
const LABEL = '[data-ui="separator-label"]'

const viewSeparator = (props: Record<string, unknown> = {}) => <Separator label="or" {...props} />

const borderWidths = (element: Element) => {
  const style = getComputedStyle(element)
  return {
    top: style.borderTopWidth,
    right: style.borderRightWidth,
    bottom: style.borderBottomWidth,
    left: style.borderLeftWidth,
  }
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

      it('it is a div, a flex line that does not shrink, centering its label across it', () => {
        expect(one(ROOT)!.localName).toBe('div')
        expect(one(ROOT)).toHaveClass('flex', 'shrink-0', 'items-center')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Separator, { props: { label: 'or' } })
      })

      it('the label is a span that shows or over the line, on the page background, with some side padding', () => {
        expect(one(LABEL)!.localName).toBe('span')
        expect(one(LABEL)).toHaveTextContent(/^or$/)
        expect(one(ROOT)).toContainElement(one(LABEL) as HTMLElement)
        expect(one(LABEL)).toHaveClass('relative', 'bg-background', 'px-2')
      })

      it('it is small muted text on one line', () => {
        expect(one(LABEL)).toHaveClass('text-sm', 'text-muted-foreground', 'whitespace-nowrap')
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

      it('it is as wide as its container, laid out as a row, with its line on its top border', () => {
        expect(one(ROOT)).toHaveClass('w-full', 'flex-row')
        expect(borderWidths(one(ROOT)!)).toEqual({
          top: '2px',
          right: '0px',
          bottom: '0px',
          left: '0px',
        })
      })

      it('it is marked horizontal', () => {
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'horizontal')
      })
    })

    describe('with orientation vertical', () => {
      beforeEach(async () => {
        await render(Separator, { props: { orientation: 'vertical' } })
      })

      it('it takes the full height of its row, laid out as a column, with its line on its start border', () => {
        expect(one(ROOT)).toHaveClass('h-full', 'flex-col', 'self-stretch')
        expect(borderWidths(one(ROOT)!)).toEqual({
          top: '0px',
          right: '0px',
          bottom: '0px',
          left: '2px',
        })
      })

      it('it is marked vertical', () => {
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'vertical')
      })
    })

    describe.each<{ size: SeparatorSize; looks: string; root: string[] }>([
      { size: 'xs', looks: 'the thinnest', root: ['w-px', 'border-l'] },
      { size: 'sm', looks: 'thin', root: ['w-[2px]', 'border-l-[2px]'] },
      { size: 'md', looks: 'medium', root: ['w-[3px]', 'border-l-[3px]'] },
      { size: 'lg', looks: 'thick', root: ['w-[4px]', 'border-l-[4px]'] },
      { size: 'xl', looks: 'the thickest', root: ['w-[5px]', 'border-l-[5px]'] },
    ])('with orientation vertical and size $size', ({ size, looks, root }) => {
      it(`its line is ${looks}`, async () => {
        await render(Separator, { props: { orientation: 'vertical', size } })
        expect(one(ROOT)).toHaveClass(...root)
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
      it('it is announced as a separator, with its orientation', async () => {
        await render(Separator, { props: { decorative: false } })
        expect(one(ROOT)).toHaveAttribute('role', 'separator')
        expect(one(ROOT)).toHaveAttribute('aria-orientation', 'horizontal')
      })
    })
  })

  describe('Prop type', () => {
    describe.each<{ type: SeparatorType; looks: string; root: string }>([
      { type: 'solid', looks: 'solid', root: 'border-solid' },
      { type: 'dashed', looks: 'dashed', root: 'border-dashed' },
      { type: 'dotted', looks: 'dotted', root: 'border-dotted' },
    ])('with type $type', ({ type, looks, root }) => {
      it(`its line is ${looks}`, async () => {
        await render(Separator, { props: { type } })
        expect(one(ROOT)).toHaveClass(root)
      })
    })

    describe('with type unknown', () => {
      it.each(['double', undefined])('it looks like solid with %s', async (type) => {
        const unknown = (await render(viewSeparator({ type }))).container
        const solid = (await render(viewSeparator({ type: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop size', () => {
    describe.each<{ size: SeparatorSize; looks: string; root: string[] }>([
      { size: 'xs', looks: 'the thinnest', root: ['h-px', 'border-t'] },
      { size: 'sm', looks: 'thin', root: ['h-[2px]', 'border-t-[2px]'] },
      { size: 'md', looks: 'medium', root: ['h-[3px]', 'border-t-[3px]'] },
      { size: 'lg', looks: 'thick', root: ['h-[4px]', 'border-t-[4px]'] },
      { size: 'xl', looks: 'the thickest', root: ['h-[5px]', 'border-t-[5px]'] },
    ])('with size $size', ({ size, looks, root }) => {
      it(`its line is ${looks}`, async () => {
        await render(Separator, { props: { size } })
        expect(one(ROOT)).toHaveClass(...root)
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like sm with %s', async (size) => {
        const unknown = (await render(viewSeparator({ size }))).container
        const sm = (await render(viewSeparator({ size: 'sm' }))).container
        expect(unknown.innerHTML).toBe(sm.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(['primary', 'neutral', 'info', 'success', 'warning', 'error'])(
      'with color %s',
      (color) => {
        it(`its line uses the --${color} tokens, in their text tone`, async () => {
          await render(Separator, { props: { color } })
          expectTokens(one(ROOT)!, 'separator', color)
          expect(one(ROOT)).toHaveClass('border-(--separator-color-text)')
        })
      },
    )

    describe('with color custom token', () => {
      it('its line uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            <Separator color="custom" />
          </div>
        ))
        expectTokens(one(ROOT)!, 'separator', 'custom')
      })

      it('where the theme does not define --custom, it is neutral', async () => {
        await render(Separator, { props: { color: 'custom' } })
        expectFill(one(ROOT)!, 'separator', 'neutral')
      })
    })

    describe('with color not a token', () => {
      it.each([undefined, '', '  ', '#db2777'])(
        'its line is in the border color, with no color variables, with %j',
        async (color) => {
          await render(Separator, { props: { color } })
          const root = one(ROOT) as HTMLElement
          expect(root).toHaveClass('border-border')
          expect(root).not.toHaveClass('border-(--separator-color-text)')
          expect(root.style.getPropertyValue('--separator-color')).toBe('')
        },
      )
    })
  })

  describe('Prop position', () => {
    describe.each<{ position: SeparatorPosition; looks: string; root: string }>([
      { position: 'left', looks: 'at the start of the line', root: 'justify-start' },
      { position: 'center', looks: 'in the middle of the line', root: 'justify-center' },
      { position: 'right', looks: 'at the end of the line', root: 'justify-end' },
    ])('with position $position', ({ position, looks, root }) => {
      it(`the label sits ${looks}`, async () => {
        await render(Separator, { props: { position, label: 'or' } })
        expect(one(ROOT)).toHaveClass(root)
      })
    })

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
