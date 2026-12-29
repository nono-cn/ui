import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Bubble,
  bubbleReactionsAttrsExclude,
  bubbleRootAttrsExclude,
  bubbleVariantNames,
  themeColors,
  type BubbleProps,
  type BubbleVariant,
} from '@nono/ui'
import { BubbleReactions, BubbleRoot } from '@/components/Bubble/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { all, one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { forceStates, type ForcedState } from '@test/shared/states'
import {
  alpha,
  expectCenteredRow,
  expectCovers,
  expectStyle,
  radius,
  spacing,
  text as fontSize,
  topmostAt,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="bubble-root"]'
const CONTENT = '[data-ui="bubble-content"]'
const REACTIONS = '[data-ui="bubble-reactions"]'

const text = 'Can you send me the report?'

const viewBubble = (props: Record<string, unknown> = {}) => (
  <Bubble text={text} {...props}>
    {{ reactions: () => 'Reactions' }}
  </Bubble>
)

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

const expectSameLook = async (props: Record<string, unknown>, expected: BubbleProps) => {
  const actual = (await render(viewBubble(props))).container
  const reference = (await render(viewBubble({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

const boxOf = (selector: string) => one(selector)!.getBoundingClientRect()

const force = async (state: ForcedState) => {
  one(CONTENT)!.setAttribute('data-force', state)
  await forceStates()
}

const backgrounds = () => all(CONTENT).map((node) => getComputedStyle(node).backgroundColor)

const expectSameBackgroundsOnHover = async (props: Record<string, unknown>) => {
  await render(() => (
    <div>
      {bubbleVariantNames.map((variant) =>
        viewBubble({ ...props, variant, 'data-force': 'hover' }),
      )}
    </div>
  ))
  const atRest = backgrounds()
  await forceStates()
  expect(atRest).toHaveLength(bubbleVariantNames.length)
  expect(backgrounds()).toEqual(atRest)
}

const centeredColumn = 'display: flex; flex-direction: column; align-items: center; width: 30rem'

const viewInCenteredColumn = (props: Record<string, unknown>) => (
  <div data-testid="row" style={centeredColumn}>
    {viewBubble(props)}
  </div>
)

const ROW = '[data-testid="row"]'

const viewWideReactions = (props: BubbleProps) => (
  <div style="width: 40rem">
    <Bubble text="Ok" {...props}>
      {{ reactions: () => <i style="display: inline-block; width: 12rem; height: 4rem" /> }}
    </Bubble>
  </div>
)

type Line = [fact: string, styles: Parameters<typeof expectStyle>[1]]

const rounded: Line = [
  'its content has rounded corners and padding',
  { borderRadius: radius('2xl'), paddingInline: spacing(3), paddingBlock: spacing(2) },
]

const noBorder: Line = ['it has no visible border', { borderColor: 'transparent' }]
const noBackground: Line = ['it has no background', { backgroundColor: 'transparent' }]
const inTextTone: Line = ['its text is in the text tone', { color: 'var(--bubble-color-text)' }]

const variants: { variant: BubbleVariant; lines: Line[]; hover: number; press: number }[] = [
  {
    variant: 'solid',
    lines: [
      rounded,
      noBorder,
      ['its background is the color', { backgroundColor: 'var(--bubble-color)' }],
      ["its text is in the color's foreground", { color: 'var(--bubble-color-foreground)' }],
    ],
    hover: 90,
    press: 80,
  },
  {
    variant: 'outline',
    lines: [
      rounded,
      [
        'it has a border in the text tone at 40%',
        { borderColor: alpha('--bubble-color-text', 40) },
      ],
      noBackground,
      inTextTone,
    ],
    hover: 10,
    press: 20,
  },
  {
    variant: 'subtle',
    lines: [
      rounded,
      [
        'it has a border in the text tone at 20%',
        { borderColor: alpha('--bubble-color-text', 20) },
      ],
      ['its background is the color at 10%', { backgroundColor: alpha('--bubble-color', 10) }],
      inTextTone,
    ],
    hover: 15,
    press: 25,
  },
  {
    variant: 'soft',
    lines: [
      rounded,
      noBorder,
      ['its background is the color at 10%', { backgroundColor: alpha('--bubble-color', 10) }],
      inTextTone,
    ],
    hover: 20,
    press: 30,
  },
  {
    variant: 'plain',
    lines: [
      ['its content has square corners and no padding', { borderRadius: '0px', padding: '0px' }],
      noBorder,
      noBackground,
      inTextTone,
    ],
    hover: 10,
    press: 20,
  },
]

describe('Bubble', () => {
  describe('Ui', () => {
    uiTests({
      name: 'bubble',
      nodes: ['root', 'content', 'reactions'],
      render: viewBubble,
      kept: { root: bubbleRootAttrsExclude, reactions: bubbleReactionsAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'bubble', render: viewBubble, node: 'content' })
  })

  describe('Base', () => {
    describe('every bubble', () => {
      beforeEach(async () => {
        await render(() => <div style="width: 30rem; text-align: center">{viewBubble()}</div>)
      })

      it('it is a div', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('it is a column', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'flex', flexDirection: 'column' })
      })

      it('it is as wide as its content', () => {
        expectStyle(ROOT, { width: 'fit-content' })
      })

      it('it is never wider than 80% of its row', () => {
        expectStyle(ROOT, { maxWidth: '80%' })
      })

      it('its content is never wider than the bubble', () => {
        // Narrower than the longest word of the text.
        one(ROOT)!.parentElement!.style.width = '3rem'
        expect(boxOf(CONTENT).width).toBeLessThanOrEqual(boxOf(ROOT).width)
      })

      it('its content has a border', () => {
        expect(one(CONTENT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
      })

      it('its text is small', () => {
        expectStyle(CONTENT, { fontSize: fontSize('sm') })
      })

      it('its text is aligned to the start, whatever the alignment around it', () => {
        expect(one(CONTENT)).toHaveStyle({ textAlign: 'start' })
      })

      it('its long words wrap', () => {
        expect(one(CONTENT)).toHaveStyle({ overflowWrap: 'break-word' })
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      it('the content shows Can you send me the report?', async () => {
        await render(Bubble, { props: { text } })
        expect(one(CONTENT)!.textContent).toBe('Can you send me the report?')
      })
    })

    describe('with text empty', () => {
      it.each(['', undefined])('the content renders, empty, with %j', async (value) => {
        await render(Bubble, { props: { text: value } })
        expect(one(CONTENT)!.textContent).toBe('')
      })
    })
  })

  describe('Prop variant', () => {
    describe.each(variants)('with variant $variant', ({ variant, lines, hover, press }) => {
      it.each(lines)('%s', async (_, styles) => {
        await render(viewBubble({ variant }))
        expectStyle(CONTENT, styles)
      })

      it(`when pressable, its background is the color at ${hover}% on hover`, async () => {
        await render(viewBubble({ variant, as: 'button' }))
        await force('hover')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', hover) })
      })

      it(`when pressable, its background is the color at ${press}% on press`, async () => {
        await render(viewBubble({ variant, as: 'button' }))
        await force('active')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', press) })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like soft with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'soft' })
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewBubble({ color }))
        expectTokens(one(ROOT)!, 'bubble', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewBubble({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'bubble', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewBubble({ color }))
          expectFill(one(ROOT)!, 'bubble', 'primary')
        },
      )
    })
  })

  describe('Prop align', () => {
    describe('with align start', () => {
      it('it sits at the start of its row, even in a column that centers what it holds', async () => {
        await render(() => viewInCenteredColumn({ align: 'start' }))
        expect(boxOf(ROOT).left).toBeCloseTo(boxOf(ROW).left, 1)
      })

      it('its content sits at its start when the reactions are wider', async () => {
        await render(() => viewWideReactions({ align: 'start' }))
        expect(boxOf(CONTENT).width).toBeLessThan(boxOf(ROOT).width)
        expect(boxOf(CONTENT).left).toBeCloseTo(boxOf(ROOT).left, 1)
      })
    })

    describe('with align end', () => {
      it('BubbleRoot receives it', async () => {
        await render(viewBubble({ align: 'end' }))
        expect(received(ROOT, BubbleRoot)).toMatchObject({ props: { align: 'end' } })
      })

      it('it sits at the end of its row, even in a column that centers what it holds', async () => {
        await render(() => viewInCenteredColumn({ align: 'end' }))
        expect(boxOf(ROOT).right).toBeCloseTo(boxOf(ROW).right, 1)
      })

      it('its content sits at its end when the reactions are wider', async () => {
        await render(() => viewWideReactions({ align: 'end' }))
        expect(boxOf(CONTENT).width).toBeLessThan(boxOf(ROOT).width)
        expect(boxOf(CONTENT).right).toBeCloseTo(boxOf(ROOT).right, 1)
      })
    })

    describe('with align unknown', () => {
      it.each(['center', undefined])('BubbleRoot receives start with %s', async (align) => {
        await render(viewBubble({ align }))
        expect(received(ROOT, BubbleRoot)).toMatchObject({ props: { align: 'start' } })
      })

      it.each(['center', undefined])('it looks like start with %s', async (align) => {
        await expectSameLook({ align }, { align: 'start' })
      })
    })
  })

  describe('Prop reactionsSide', () => {
    describe('with reactionsSide top', () => {
      it('BubbleReactions receives it as side', async () => {
        await render(viewBubble({ reactionsSide: 'top' }))
        expect(received(REACTIONS, BubbleReactions)).toMatchObject({ props: { side: 'top' } })
      })

      it('the reactions show above the content and overlap its top edge', async () => {
        await render(viewBubble({ reactionsSide: 'top' }))
        expect(boxOf(REACTIONS).top).toBeLessThan(boxOf(CONTENT).top)
        expect(boxOf(REACTIONS).bottom).toBeGreaterThan(boxOf(CONTENT).top)
        expectStyle(REACTIONS, { marginBottom: spacing(-2) })
      })
    })

    describe('with reactionsSide bottom', () => {
      it('the reactions show below the content and overlap its bottom edge', async () => {
        await render(viewBubble({ reactionsSide: 'bottom' }))
        expect(boxOf(REACTIONS).bottom).toBeGreaterThan(boxOf(CONTENT).bottom)
        expect(boxOf(REACTIONS).top).toBeLessThan(boxOf(CONTENT).bottom)
        expectStyle(REACTIONS, { marginTop: spacing(-2) })
      })
    })

    describe('with reactionsSide unknown', () => {
      it.each(['left', undefined])(
        'BubbleReactions receives bottom as side with %s',
        async (reactionsSide) => {
          await render(viewBubble({ reactionsSide }))
          expect(received(REACTIONS, BubbleReactions)).toMatchObject({ props: { side: 'bottom' } })
        },
      )

      it.each(['left', undefined])('it looks like bottom with %s', async (reactionsSide) => {
        await expectSameLook({ reactionsSide }, { reactionsSide: 'bottom' })
      })
    })
  })

  describe('Prop reactionsAlign', () => {
    describe('with reactionsAlign start', () => {
      it('BubbleReactions receives it as align', async () => {
        await render(viewBubble({ reactionsAlign: 'start' }))
        expect(received(REACTIONS, BubbleReactions)).toMatchObject({ props: { align: 'start' } })
      })

      it('the reactions sit near the start of the edge', async () => {
        await render(viewBubble({ align: 'end', reactionsAlign: 'start' }))
        const margin = parseFloat(getComputedStyle(one(REACTIONS)!).marginInlineStart)
        expect(boxOf(REACTIONS).left - boxOf(CONTENT).left).toBeCloseTo(margin, 1)
        expectStyle(REACTIONS, { marginInlineStart: spacing(3) })
      })
    })

    describe('with reactionsAlign end', () => {
      it('the reactions sit near the end of the edge', async () => {
        await render(viewBubble({ align: 'start', reactionsAlign: 'end' }))
        const margin = parseFloat(getComputedStyle(one(REACTIONS)!).marginInlineEnd)
        expect(boxOf(CONTENT).right - boxOf(REACTIONS).right).toBeCloseTo(margin, 1)
        expectStyle(REACTIONS, { marginInlineEnd: spacing(3) })
      })
    })

    describe('with reactionsAlign unknown', () => {
      it.each(['center', undefined])(
        'BubbleReactions receives end as align with %s',
        async (reactionsAlign) => {
          await render(viewBubble({ reactionsAlign }))
          expect(received(REACTIONS, BubbleReactions)).toMatchObject({ props: { align: 'end' } })
        },
      )

      it.each(['center', undefined])('it looks like end with %s', async (reactionsAlign) => {
        await expectSameLook({ reactionsAlign }, { reactionsAlign: 'end' })
      })
    })
  })

  describe('Prop as', () => {
    describe('with as', () => {
      it.each([
        { as: 'p', tag: 'P' },
        { as: 'blockquote', tag: 'BLOCKQUOTE' },
        { as: 'button', tag: 'BUTTON' },
        { as: Section, tag: 'SECTION' },
      ])('the content is a $tag, with the message inside it', async ({ as, tag }) => {
        await render(viewBubble({ as }))
        expect(one(CONTENT)!.tagName).toBe(tag)
        expect(one(CONTENT)!.textContent).toBe(text)
      })
    })

    describe('without as', () => {
      it('the content is a div', async () => {
        await render(viewBubble())
        expect(one(CONTENT)!.tagName).toBe('DIV')
      })
    })

    describe('with pressable content', () => {
      describe.each([{ as: 'button' }, { as: 'a', href: '#report' }])('with as $as', (props) => {
        beforeEach(async () => {
          await render(viewBubble(props))
        })

        it('it shows a pointer', () => {
          expect(one(CONTENT)).toHaveStyle({ cursor: 'pointer' })
        })

        it('its colors and its ring change smoothly', () => {
          expect(one(CONTENT)).toHaveStyle({
            transitionProperty: 'color, background-color, border-color, box-shadow',
          })
        })

        it('focused from the keyboard, it has a border in the text tone', async () => {
          await force('focus')
          expectStyle(CONTENT, { borderColor: 'var(--bubble-color-text)' })
        })

        it('focused from the keyboard, it has a ring in the text tone at 30%, with no outline', async () => {
          await force('focus')
          expect(one(CONTENT)).toHaveStyle({ outlineStyle: 'none' })
          expectStyle(CONTENT, { boxShadow: `0 0 0 3px ${alpha('--bubble-color-text', 30)}` })
        })
      })
    })

    describe('with content that cannot be pressed', () => {
      it.each(['p', 'a'])('it shows no pointer with %s', async (as) => {
        await render(viewBubble({ as }))
        expect(getComputedStyle(one(CONTENT)!).cursor).not.toBe('pointer')
      })

      it.each(['p', 'a'])('its background does not change on hover with %s', async (as) => {
        await expectSameBackgroundsOnHover({ as })
      })
    })

    describe('with disabled content', () => {
      describe.each([
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#report', 'aria-disabled': 'true' },
      ])('with %o', (props) => {
        it('it shows a not-allowed cursor', async () => {
          await render(viewBubble(props))
          expect(one(CONTENT)).toHaveStyle({ cursor: 'not-allowed' })
        })

        it('its background does not change on hover', async () => {
          await expectSameBackgroundsOnHover(props)
        })

        it('it is faded', async () => {
          await render(viewBubble(props))
          expect(one(CONTENT)).toHaveStyle({ opacity: '0.5' })
        })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<BubbleProps>([{ text }, { text: undefined }])(
        'the slot content shows in the content, in place of the text, with text $text',
        async (props) => {
          await render(() => <Bubble {...props}>{{ default: () => <b>Slot</b> }}</Bubble>)
          expect(one(CONTENT)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot reactions', () => {
    describe('with reactions slot', () => {
      it('the slot content shows in a div, after the content and not inside it', async () => {
        await render(() => <Bubble text={text}>{{ reactions: () => <b>Slot</b> }}</Bubble>)
        expect(one(REACTIONS)!.tagName).toBe('DIV')
        expect(one(CONTENT)!.nextElementSibling).toBe(one(REACTIONS))
        expect(one(REACTIONS)!.innerHTML).toBe('<b>Slot</b>')
      })

      it('it is a row with a small gap, centered vertically', async () => {
        await render(() => (
          <Bubble text={text}>{{ reactions: () => [<b>Like</b>, <i>2</i>] }}</Bubble>
        ))
        ;(one(REACTIONS) as HTMLElement).style.height = '10rem'
        expectStyle(REACTIONS, { gap: spacing(1) })
        expectCenteredRow(REACTIONS, [`${REACTIONS} > b`, `${REACTIONS} > i`])
      })

      it('it is a pill', async () => {
        await render(viewBubble())
        expectStyle(REACTIONS, {
          minHeight: spacing(6),
          borderRadius: radius('full'),
          paddingInline: spacing(2),
        })
      })

      it.each(['top', 'bottom'])(
        'it is over the content, not behind it, with reactionsSide %s',
        async (reactionsSide) => {
          await render(viewBubble({ reactionsSide }))
          const { left, width } = boxOf(REACTIONS)
          const top = Math.max(boxOf(REACTIONS).top, boxOf(CONTENT).top)
          const bottom = Math.min(boxOf(REACTIONS).bottom, boxOf(CONTENT).bottom)
          const front = document.elementFromPoint(left + width / 2, (top + bottom) / 2)
          expect(front).toBe(one(REACTIONS))
        },
      )

      it('it stays under what covers the bubble, even with its z-index', async () => {
        await render(() => (
          <div style="position: relative">
            <div data-testid="cover" style="position: absolute; inset: 0; z-index: 1" />
            {viewBubble()}
          </div>
        ))
        expect(topmostAt(REACTIONS)).toBe(one('[data-testid="cover"]'))
      })

      it('it has a border', async () => {
        await render(viewBubble())
        expect(one(REACTIONS)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(REACTIONS, { borderColor: 'var(--border)' })
      })

      it('it has a light shadow, and a ring in the card color that sets it off', async () => {
        await render(viewBubble())
        expectStyle(REACTIONS, {
          boxShadow: '0 0 0 2px var(--card), 0 1px 2px 0 rgb(0 0 0 / 0.05)',
        })
      })

      it('it has the card background and text', async () => {
        await render(viewBubble())
        expectStyle(REACTIONS, {
          backgroundColor: 'var(--card)',
          color: 'var(--card-foreground)',
        })
      })

      it('its text is extra small', async () => {
        await render(viewBubble())
        expectStyle(REACTIONS, { fontSize: fontSize('xs') })
      })

      it('its text stays on one line', async () => {
        await render(viewBubble())
        expect(one(REACTIONS)).toHaveStyle({ whiteSpace: 'nowrap' })
      })
    })

    describe('with reactions slot wider than the content', () => {
      it.each(['start', 'end'] as const)(
        'the bubble is wide enough to hold the reactions with align %s',
        async (align) => {
          await render(() => viewWideReactions({ align }))
          expect(boxOf(REACTIONS).width).toBeGreaterThan(boxOf(CONTENT).width)
          expect(boxOf(ROOT).left).toBeLessThanOrEqual(boxOf(REACTIONS).left)
          expect(boxOf(ROOT).right).toBeGreaterThanOrEqual(boxOf(REACTIONS).right)
        },
      )

      it.each(['top', 'bottom'] as const)(
        'it is tall enough to hold them with reactionsSide %s',
        async (reactionsSide) => {
          await render(() => viewWideReactions({ reactionsSide }))
          expect(boxOf(ROOT).top).toBeLessThanOrEqual(boxOf(REACTIONS).top)
          expect(boxOf(ROOT).bottom).toBeGreaterThanOrEqual(boxOf(REACTIONS).bottom)
        },
      )

      it('its content is as wide as without them', async () => {
        const { container } = await render(Bubble, { props: { text: 'Ok' } })
        const { width } = container.querySelector(CONTENT)!.getBoundingClientRect()
        const wide = (await render(() => viewWideReactions({}))).container
        expect(wide.querySelector(CONTENT)!.getBoundingClientRect().width).toBeCloseTo(width, 1)
      })
    })

    describe('with reactions slot and a button', () => {
      it('the pill has no padding around it', async () => {
        await render(() => (
          <Bubble text={text}>{{ reactions: () => <button type="button">Retry</button> }}</Bubble>
        ))
        expect(one(REACTIONS)).toHaveStyle({ padding: '0px' })
      })
    })

    describe('without reactions slot', () => {
      it('there are no reactions', async () => {
        await render(Bubble, { props: { text } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(REACTIONS)).toBeNull()
      })

      it('the bubble is as tall as its content', async () => {
        await render(Bubble, { props: { text } })
        expectCovers(ROOT, CONTENT)
      })
    })
  })
})
