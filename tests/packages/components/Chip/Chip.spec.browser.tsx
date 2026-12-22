import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Chip, type ChipPosition, type ChipProps, type ChipSize } from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="chip-root"]'
const CONTENT = '[data-ui="chip-content"]'
const INDICATOR = '[data-ui="chip-indicator"]'

const viewChip = (props: Record<string, unknown> = {}) => (
  <Chip {...props}>{{ default: () => <span>Content</span> }}</Chip>
)

describe('Chip', () => {
  describe('Ui', () => {
    uiTests({ name: 'chip', nodes: ['root', 'content', 'indicator'], render: viewChip })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'chip', render: viewChip })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewChip, changes: { show: [true, false] } })
  })

  describe('Base', () => {
    describe('every chip', () => {
      beforeEach(async () => {
        await render(Chip)
      })

      it('it is a div that centers its content and does not shrink, a positioning context for the indicator', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
        expect(one(ROOT)).toHaveClass(
          'relative',
          'inline-flex',
          'shrink-0',
          'items-center',
          'justify-center',
        )
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      beforeEach(async () => {
        await render(Chip, { props: { text: '99+' } })
      })

      it('the indicator is a badge with 99+, taller and at least as wide as the dot is tall plus a little room', () => {
        expect(one(INDICATOR)).toHaveTextContent(/^99\+$/)
        expect(one(INDICATOR)).toHaveClass(
          'inline-flex',
          'h-[calc(var(--chip-dot-size)+0.5rem)]',
          'min-w-[calc(var(--chip-dot-size)+0.5rem)]',
          'items-center',
          'justify-center',
        )
      })

      it("its text is in the color's foreground, medium weight, on one line, with figures of the same width", () => {
        expect(one(INDICATOR)).toHaveClass(
          'text-(--chip-color-foreground)',
          'font-medium',
          'whitespace-nowrap',
          'tabular-nums',
        )
      })
    })

    describe('with text zero', () => {
      it('the indicator is a badge with 0', async () => {
        await render(Chip, { props: { text: 0 } })
        expect(one(INDICATOR)).toHaveTextContent(/^0$/)
        expect(one(INDICATOR)).toHaveClass('h-[calc(var(--chip-dot-size)+0.5rem)]')
      })
    })

    describe('with text empty', () => {
      it.each(['', undefined])(
        'the indicator is a plain dot, as big as the dot size, with %s',
        async (text) => {
          await render(Chip, { props: { text } })
          expect(one(INDICATOR)!.textContent).toBe('')
          expect(one(INDICATOR)).toHaveClass('size-(--chip-dot-size)')
        },
      )
    })
  })

  describe('Prop color', () => {
    describe.each(['primary', 'neutral', 'info', 'success', 'warning', 'error'])(
      'with color %s',
      (color) => {
        it(`it uses the --${color} tokens`, async () => {
          await render(Chip, { props: { color } })
          expectTokens(one(ROOT)!, 'chip', color)
        })
      },
    )

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            <Chip color="custom" />
          </div>
        ))
        expectTokens(one(ROOT)!, 'chip', 'custom')
      })

      it('where the theme does not define --custom, it is primary', async () => {
        await render(Chip, { props: { color: 'custom' } })
        expectFill(one(ROOT)!, 'chip', 'primary')
      })
    })

    describe('with color not a token', () => {
      it.each([undefined, '#db2777'])('it is primary with %s', async (color) => {
        await render(Chip, { props: { color } })
        expectTokens(one(ROOT)!, 'chip', 'primary')
      })
    })
  })

  describe('Prop size', () => {
    describe.each<{ size: ChipSize; looks: string; dot: string }>([
      { size: '3xs', looks: 'the smallest', dot: '[--chip-dot-size:--spacing(1)]' },
      { size: '2xs', looks: 'a step larger', dot: '[--chip-dot-size:--spacing(1.25)]' },
      { size: 'xs', looks: 'a step larger', dot: '[--chip-dot-size:--spacing(1.5)]' },
      { size: 'sm', looks: 'a step larger', dot: '[--chip-dot-size:--spacing(1.75)]' },
      { size: 'md', looks: 'medium', dot: '[--chip-dot-size:--spacing(2)]' },
      { size: 'lg', looks: 'a step larger', dot: '[--chip-dot-size:--spacing(2.25)]' },
      { size: 'xl', looks: 'a step larger', dot: '[--chip-dot-size:--spacing(2.5)]' },
      { size: '2xl', looks: 'a step larger', dot: '[--chip-dot-size:--spacing(2.75)]' },
      { size: '3xl', looks: 'the largest', dot: '[--chip-dot-size:--spacing(3)]' },
    ])('with size $size', ({ size, looks, dot }) => {
      it(`the dot is ${looks}`, async () => {
        await render(Chip, { props: { size } })
        expect(one(INDICATOR)).toHaveClass(dot)
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewChip({ size, text: 3 }))).container
        const md = (await render(viewChip({ size: 'md', text: 3 }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })

    describe.each<{ size: ChipSize; looks: string; badge: string[] }>([
      {
        size: '3xs',
        looks: 'the tightest padding and the smallest text',
        badge: ['px-0.5', 'text-[0.5rem]'],
      },
      {
        size: '2xs',
        looks: 'the tightest padding and the smallest text',
        badge: ['px-0.5', 'text-[0.5rem]'],
      },
      {
        size: 'xs',
        looks: 'a tight padding and tiny text',
        badge: ['px-0.75', 'text-[0.5625rem]'],
      },
      {
        size: 'sm',
        looks: 'a tight padding and tiny text',
        badge: ['px-0.75', 'text-[0.5625rem]'],
      },
      { size: 'md', looks: 'a small padding and tiny text', badge: ['px-1', 'text-[0.625rem]'] },
      { size: 'lg', looks: 'a small padding and tiny text', badge: ['px-1', 'text-[0.625rem]'] },
      { size: 'xl', looks: 'a small padding and small text', badge: ['px-1', 'text-[0.6875rem]'] },
      { size: '2xl', looks: 'a small padding and small text', badge: ['px-1', 'text-[0.6875rem]'] },
      { size: '3xl', looks: 'a small padding and extra small text', badge: ['px-1', 'text-xs'] },
    ])('with size $size and text', ({ size, looks, badge }) => {
      it(`the badge has ${looks}`, async () => {
        await render(Chip, { props: { size, text: 3 } })
        expect(one(INDICATOR)).toHaveClass(...badge)
      })
    })
  })

  describe('Prop position', () => {
    describe('with position top-right', () => {
      it.each(['top-right', undefined] as const)(
        'the indicator sits on the top-right corner, half outside the content, with %s',
        async (position) => {
          await render(Chip, { props: { position } })
          expect(one(INDICATOR)).toHaveClass('bottom-(--chip-offset)', 'left-(--chip-offset)')
        },
      )

      it.each(['top-right', undefined] as const)(
        'it overlaps the content by half a dot, so a badge with a long text grows outwards, with %s',
        async (position) => {
          await render(Chip, { props: { position } })
          expect(one(INDICATOR)).toHaveClass('[--chip-offset:calc(100%-var(--chip-dot-size)/2)]')
        },
      )
    })

    describe.each<{ position: ChipPosition; corner: string[] }>([
      { position: 'bottom-right', corner: ['top-(--chip-offset)', 'left-(--chip-offset)'] },
      { position: 'top-left', corner: ['right-(--chip-offset)', 'bottom-(--chip-offset)'] },
      { position: 'bottom-left', corner: ['top-(--chip-offset)', 'right-(--chip-offset)'] },
    ])('with position $position', ({ position, corner }) => {
      it(`the indicator sits on the ${position} corner, half outside the content`, async () => {
        await render(Chip, { props: { position } })
        expect(one(INDICATOR)).toHaveClass(...corner)
      })
    })

    describe('with position unknown', () => {
      it('it looks like top-right', async () => {
        const unknown = (await render(viewChip({ position: 'center' }))).container
        const topRight = (await render(viewChip({ position: 'top-right' }))).container
        expect(unknown.innerHTML).toBe(topRight.innerHTML)
      })
    })
  })

  describe('Prop show', () => {
    describe('with show', () => {
      it.each([true, undefined])(
        'the indicator is a round span over the content, filled with the color, with a ring in the page background, with %s',
        async (show) => {
          await render(viewChip({ show }))
          expect(one(INDICATOR)!.tagName).toBe('SPAN')
          expect(one(INDICATOR)).toHaveClass(
            'absolute',
            'rounded-full',
            'bg-(--chip-color)',
            'ring-2',
            'ring-background',
          )
        },
      )
    })

    describe('without show', () => {
      beforeEach(async () => {
        await render(viewChip({ show: false, text: 3 }))
      })

      it('only the content shows, with no indicator', () => {
        expect(one(CONTENT)).toHaveTextContent('Content')
        expect(one(INDICATOR)).toBeNull()
      })
    })
  })

  describe('Prop inset', () => {
    describe.each<{ position: ChipPosition; corner: string[] }>([
      { position: 'top-right', corner: ['top-0', 'right-0'] },
      { position: 'bottom-right', corner: ['right-0', 'bottom-0'] },
      { position: 'top-left', corner: ['top-0', 'left-0'] },
      { position: 'bottom-left', corner: ['bottom-0', 'left-0'] },
    ])('with inset and position $position', ({ position, corner }) => {
      it(`the indicator sits inside the ${position} corner`, async () => {
        await render(Chip, { props: { inset: true, position } })
        expect(one(INDICATOR)).toHaveClass(...corner)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      beforeEach(async () => {
        await render(() => <Chip>{{ default: () => <b>Slot</b> }}</Chip>)
      })

      it('the slot content shows in a centered div', () => {
        expect(one(CONTENT)!.tagName).toBe('DIV')
        expect(one(CONTENT)).toHaveClass('inline-flex', 'items-center', 'justify-center')
        expect(one(CONTENT)!.innerHTML).toBe('<b>Slot</b>')
      })
    })

    describe('without default slot', () => {
      beforeEach(async () => {
        await render(Chip)
      })

      it('only the indicator shows, with no content node', () => {
        expect(one(INDICATOR)).not.toBeNull()
        expect(one(CONTENT)).toBeNull()
      })
    })
  })

  describe('Slot indicator', () => {
    describe('with indicator slot', () => {
      it.each<ChipProps>([{ text: 3 }, { text: undefined }])(
        'the slot content shows in the indicator, a badge, in place of the text, with text $text',
        async (props) => {
          await render(() => <Chip {...props}>{{ indicator: () => <b>Slot</b> }}</Chip>)
          expect(one(INDICATOR)!.innerHTML).toBe('<b>Slot</b>')
          expect(one(INDICATOR)).toHaveClass('h-[calc(var(--chip-dot-size)+0.5rem)]')
        },
      )
    })
  })
})
