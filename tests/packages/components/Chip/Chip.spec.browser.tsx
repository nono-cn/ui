import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import {
  Chip,
  chipPositions,
  themeColors,
  type ChipPosition,
  type ChipProps,
  type ChipSize,
} from '@nono/ui'
import { ChipContent, ChipIndicator, ChipRoot } from '@/components/Chip/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import {
  color,
  expectCenteredRow,
  expectSameSize,
  expectStyle,
  radius,
  spacing,
  text,
  topmostAt,
  weight,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="chip-root"]'
const CONTENT = '[data-ui="chip-content"]'
const INDICATOR = '[data-ui="chip-indicator"]'

const viewChip = (props: Record<string, unknown> = {}) => (
  <Chip text="3" {...props}>
    {{ default: () => 'Content' }}
  </Chip>
)

const viewBox = (props: ChipProps = {}) => (
  <Chip {...props}>{{ default: () => <div class="size-10" /> }}</Chip>
)

const axes = ['width', 'height'] as const

const measure = async (props: ChipProps & { position: ChipPosition }) => {
  const { container } = await render(viewBox(props))
  const indicator = container.querySelector(INDICATOR)!.getBoundingClientRect()
  const content = container.querySelector(CONTENT)!.getBoundingClientRect()
  const outside = {
    width: props.position.endsWith('right')
      ? indicator.right - content.right
      : content.left - indicator.left,
    height: props.position.startsWith('top')
      ? content.top - indicator.top
      : indicator.bottom - content.bottom,
  }
  const inside = {
    width: indicator.width - outside.width,
    height: indicator.height - outside.height,
  }
  return { outside, inside }
}

const expectBadge = async () => {
  const badge = (await render(Chip, { props: { text: '3' } })).container
  expect(look(one(INDICATOR)!)).toEqual(look(badge.querySelector(INDICATOR)!))
}

const badgeSide = 'calc(var(--chip-dot-size) + 0.5rem)'

type Line = [fact: string, styles: Parameters<typeof expectStyle>[1]]

const sizes: { size: ChipSize; dot: [fact: string, side: string]; badge: Line[] }[] = [
  {
    size: '3xs',
    dot: ['the dot is the smallest', spacing(1)],
    badge: [
      ['the side padding of the badge is the tightest', { paddingInline: spacing(0.5) }],
      ['its text is the smallest', { fontSize: '0.5rem' }],
    ],
  },
  {
    size: '2xs',
    dot: ['the dot is a step larger than 3xs', spacing(1.25)],
    badge: [
      ['the side padding of the badge is the tightest', { paddingInline: spacing(0.5) }],
      ['its text is the smallest', { fontSize: '0.5rem' }],
    ],
  },
  {
    size: 'xs',
    dot: ['the dot is a step larger than 2xs', spacing(1.5)],
    badge: [
      ['the side padding of the badge is medium', { paddingInline: spacing(0.75) }],
      ['its text is a step larger than 2xs', { fontSize: '0.5625rem' }],
    ],
  },
  {
    size: 'sm',
    dot: ['the dot is a step larger than xs', spacing(1.75)],
    badge: [
      ['the side padding of the badge is medium', { paddingInline: spacing(0.75) }],
      ['its text is a step larger than 2xs', { fontSize: '0.5625rem' }],
    ],
  },
  {
    size: 'md',
    dot: ['the dot is medium', spacing(2)],
    badge: [
      ['the side padding of the badge is the widest', { paddingInline: spacing(1) }],
      ['its text is medium', { fontSize: '0.625rem' }],
    ],
  },
  {
    size: 'lg',
    dot: ['the dot is a step larger than md', spacing(2.25)],
    badge: [
      ['the side padding of the badge is the widest', { paddingInline: spacing(1) }],
      ['its text is medium', { fontSize: '0.625rem' }],
    ],
  },
  {
    size: 'xl',
    dot: ['the dot is a step larger than lg', spacing(2.5)],
    badge: [
      ['the side padding of the badge is the widest', { paddingInline: spacing(1) }],
      ['its text is a step larger than lg', { fontSize: '0.6875rem' }],
    ],
  },
  {
    size: '2xl',
    dot: ['the dot is a step larger than xl', spacing(2.75)],
    badge: [
      ['the side padding of the badge is the widest', { paddingInline: spacing(1) }],
      ['its text is a step larger than lg', { fontSize: '0.6875rem' }],
    ],
  },
  {
    size: '3xl',
    dot: ['the dot is the largest', spacing(3)],
    badge: [
      ['the side padding of the badge is the widest', { paddingInline: spacing(1) }],
      ['its text is the largest', { fontSize: text('xs') }],
    ],
  },
]

const expectSameLook = async (props: Record<string, unknown>, expected: ChipProps) => {
  const actual = (await render(viewChip(props))).container
  const reference = (await render(viewChip({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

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
        await render(viewBox({ text: '99+' }))
      })

      it('its root is ChipRoot, a div', () => {
        expect(received(ROOT, ChipRoot)).toBeDefined()
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('it sits in a line of text', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
      })

      it.each([
        ['column', 'display: flex; flex-direction: column; width: 20rem'],
        ['row', 'display: flex; height: 10rem'],
        ['grid', 'display: grid; width: 20rem; height: 10rem'],
      ])('it is as big as its content, not stretched by a %s', (_, style) => {
        one(ROOT)!.parentElement!.setAttribute('style', style)
        expectSameSize(ROOT, `${CONTENT} > div`)
      })

      it('it is a positioning context for the indicator', () => {
        expect(one(ROOT)).toHaveStyle({ position: 'relative' })
      })

      it('the indicator is ChipIndicator, a span', () => {
        expect(received(INDICATOR, ChipIndicator)).toBeDefined()
        expect(one(INDICATOR)!.tagName).toBe('SPAN')
      })

      it('the indicator is placed over the content', () => {
        expect(one(INDICATOR)).toHaveStyle({ position: 'absolute' })
      })

      it('the indicator is round', () => {
        expectStyle(INDICATOR, { borderRadius: radius('full') })
      })

      it('the indicator is filled with the color', () => {
        expectStyle(INDICATOR, { backgroundColor: 'var(--chip-color)' })
      })

      it('the indicator has a ring in the page background', () => {
        expectStyle(INDICATOR, { boxShadow: `0 0 0 2px ${color('background')}` })
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      beforeEach(async () => {
        await render(Chip, { props: { text: '99+' } })
      })

      it('the indicator shows 99+', () => {
        expect(one(INDICATOR)!.textContent).toBe('99+')
      })

      it('it is a badge a little taller than the dot', () => {
        expectStyle(INDICATOR, { height: badgeSide })
      })

      it('it is at least as wide as it is tall', () => {
        expectStyle(INDICATOR, { minWidth: badgeSide })
      })

      it('its text is centered', () => {
        // A small box takes the place of the text, whose glyphs are not exactly centered in their line.
        one(INDICATOR)!.innerHTML = '<b style="width: 0.25rem; height: 0.25rem"></b>'
        expectCenteredRow(INDICATOR, [`${INDICATOR} > b`])
      })

      it("its text is in the color's foreground", () => {
        expectStyle(INDICATOR, { color: 'var(--chip-color-foreground)' })
      })

      it('its text is medium weight', () => {
        expectStyle(INDICATOR, { fontWeight: weight('medium') })
      })

      it('its text stays on one line', () => {
        expect(one(INDICATOR)).toHaveStyle({ whiteSpace: 'nowrap' })
      })

      it('its figures all have the same width', () => {
        expect(one(INDICATOR)).toHaveStyle({ fontVariantNumeric: 'tabular-nums' })
      })
    })

    describe('with text zero', () => {
      beforeEach(async () => {
        await render(Chip, { props: { text: 0 } })
      })

      it('the indicator shows 0', () => {
        expect(one(INDICATOR)!.textContent).toBe('0')
      })

      it('it is a badge, as with any other text', async () => {
        await expectBadge()
      })
    })

    describe('with text empty', () => {
      it.each(['', undefined])('the indicator is empty with %j', async (value) => {
        await render(Chip, { props: { text: value } })
        expect(one(INDICATOR)!.textContent).toBe('')
      })

      it.each(['', undefined])(
        'it is a plain dot, as big as the dot size, with %j',
        async (value) => {
          await render(Chip, { props: { text: value } })
          expectStyle(INDICATOR, { width: 'var(--chip-dot-size)', height: 'var(--chip-dot-size)' })
        },
      )
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewChip({ color }))
        expectTokens(one(ROOT)!, 'chip', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewChip({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'chip', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewChip({ color }))
          expectFill(one(ROOT)!, 'chip', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, dot: [fact, side] }) => {
      it(fact, async () => {
        await render(Chip, { props: { size } })
        expectStyle(INDICATOR, { width: side, height: side })
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })

    describe.each(sizes)('with size $size and text', ({ size, badge }) => {
      it.each(badge)('%s', async (_, styles) => {
        await render(Chip, { props: { size, text: '3' } })
        expectStyle(INDICATOR, styles)
      })
    })
  })

  describe('Prop position', () => {
    describe.each(chipPositions)('with position %s', (position) => {
      it(`the indicator sits over the ${position} corner of the content`, async () => {
        const { outside, inside } = await measure({ position })
        for (const axis of axes) {
          expect(inside[axis], axis).toBeGreaterThan(0)
          expect(outside[axis], axis).toBeCloseTo(inside[axis], 1)
        }
      })
    })

    describe('with position unknown', () => {
      it.each(['center', undefined])('it looks like top-right with %s', async (position) => {
        await expectSameLook({ position }, { position: 'top-right' })
      })
    })

    describe('with position and text', () => {
      it.each(chipPositions)(
        'the badge overlaps the content by half a dot, as much as the dot does, with %s',
        async (position) => {
          const dot = await measure({ position })
          const badge = await measure({ position, text: '99+' })
          for (const axis of axes) {
            expect(badge.inside[axis], axis).toBeCloseTo(dot.inside[axis], 1)
          }
        },
      )

      it.each(chipPositions)('it grows away from the content with %s', async (position) => {
        const dot = await measure({ position })
        const badge = await measure({ position, text: '99+' })
        for (const axis of axes) {
          expect(badge.outside[axis], axis).toBeGreaterThan(dot.outside[axis])
        }
      })
    })
  })

  describe('Prop show', () => {
    describe('with show', () => {
      it('ChipRoot receives it', async () => {
        await render(viewChip({ show: false }))
        expect(received(ROOT, ChipRoot)).toMatchObject({ props: { show: false } })
      })
    })

    describe('with show not given', () => {
      it('ChipRoot receives true', async () => {
        await render(viewChip())
        expect(received(ROOT, ChipRoot)).toMatchObject({ props: { show: true } })
      })
    })
  })

  describe('Prop inset', () => {
    describe.each(chipPositions)('with inset and position %s', (position) => {
      it(`the indicator sits inside the ${position} corner of the content`, async () => {
        const { outside, inside } = await measure({ position, inset: true })
        for (const axis of axes) {
          expect(inside[axis], axis).toBeGreaterThan(0)
          expect(outside[axis], axis).toBeCloseTo(0, 1)
        }
      })
    })

    describe('with inset, position and text', () => {
      it.each(chipPositions)(
        'the badge stays inside the corner, against its edges, as the dot does, with %s',
        async (position) => {
          const { outside } = await measure({ position, inset: true, text: '99+' })
          for (const axis of axes) expect(outside[axis], axis).toBeCloseTo(0, 1)
        },
      )

      it.each(chipPositions)('it grows over the content with %s', async (position) => {
        const dot = await measure({ position, inset: true })
        const badge = await measure({ position, inset: true, text: '99+' })
        for (const axis of axes) {
          expect(badge.inside[axis], axis).toBeGreaterThan(dot.inside[axis])
        }
      })
    })

    describe('without inset', () => {
      it.each([false, undefined])(
        'the indicator sits over the corner, partly outside the content, with %s',
        async (inset) => {
          const { outside, inside } = await measure({ position: 'top-right', inset })
          for (const axis of axes) {
            expect(outside[axis], axis).toBeGreaterThan(0)
            expect(inside[axis], axis).toBeGreaterThan(0)
          }
        },
      )
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('the slot content shows in ChipContent, a div before the indicator', async () => {
        await render(() => <Chip>{{ default: () => <b>Slot</b> }}</Chip>)
        expect(received(CONTENT, ChipContent)).toBeDefined()
        expect(one(CONTENT)!.tagName).toBe('DIV')
        expect(one(CONTENT)!.innerHTML).toBe('<b>Slot</b>')
        expect(one(CONTENT)!.nextElementSibling).toBe(one(INDICATOR))
      })

      it('what it holds sits in a row, centered vertically', async () => {
        await render(() => (
          <Chip>
            <div class="h-10 w-4" />
            <span class="size-4" />
          </Chip>
        ))
        expectCenteredRow(CONTENT, [`${CONTENT} > div`, `${CONTENT} > span`])
      })

      it('what it holds stays under the indicator, even with a z-index', async () => {
        await render(() => (
          <Chip text="3" inset>
            <div class="relative z-10 size-10" />
          </Chip>
        ))
        // Presses go through the indicator, and topmostAt only finds what takes them.
        ;(one(INDICATOR) as HTMLElement).style.pointerEvents = 'auto'
        expect(topmostAt(INDICATOR)).toBe(one(INDICATOR))
      })
    })

    describe('without default slot', () => {
      it('only the indicator shows, with no content node', async () => {
        await render(Chip)
        expect(one(INDICATOR)).not.toBeNull()
        expect(one(CONTENT)).toBeNull()
      })
    })
  })

  describe('Slot indicator', () => {
    describe('with indicator slot', () => {
      it.each<ChipProps>([{ text: '3' }, { text: undefined }])(
        'the slot content shows in the indicator, in place of the text, with text $text',
        async (props) => {
          await render(() => <Chip {...props}>{{ indicator: () => <b>Slot</b> }}</Chip>)
          expect(one(INDICATOR)!.innerHTML).toBe('<b>Slot</b>')
        },
      )

      it.each<ChipProps>([{ text: '3' }, { text: undefined }])(
        'the indicator is a badge, as with text, with text $text',
        async (props) => {
          await render(() => <Chip {...props}>{{ indicator: () => <b>Slot</b> }}</Chip>)
          await expectBadge()
        },
      )
    })
  })

  describe('Behavior pointer', () => {
    describe('pressing the indicator presses the content under it', () => {
      const onClick = vi.fn()

      beforeEach(async () => {
        onClick.mockClear()
        await render(() => (
          <Chip text="3" inset>
            <button class="size-10" onClick={onClick} />
          </Chip>
        ))
        await userEvent.click(one(INDICATOR)!, { force: true })
      })

      it('the button is clicked', () => {
        expect(onClick).toHaveBeenCalledOnce()
      })
    })
  })
})
