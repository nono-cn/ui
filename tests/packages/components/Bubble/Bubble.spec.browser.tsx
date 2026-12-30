import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Bubble,
  bubbleReactionsAttrsExclude,
  bubbleRootAttrsExclude,
  themeColors,
  type BubbleProps,
} from '@nono/ui'
import { BubbleReactions, BubbleRoot } from '@/components/Bubble/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { forceStates, type ForcedState } from '@test/shared/states'
import {
  alpha,
  color as themeColor,
  expectStyle,
  radius,
  shadow,
  spacing,
  text,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="bubble-root"]'
const CONTENT = '[data-ui="bubble-content"]'
const REACTIONS = '[data-ui="bubble-reactions"]'

const viewBubble = (props: Record<string, unknown> = {}) => (
  <Bubble text="Can you send me the report?" {...props}>
    {{ reactions: () => <b>Like</b> }}
  </Bubble>
)

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

const force = async (state: ForcedState) => {
  one(CONTENT)!.setAttribute('data-force', state)
  await forceStates()
}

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
        await render(() => <div style="text-align: center">{viewBubble()}</div>)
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
        expect(one(ROOT)).toHaveStyle({ maxWidth: '80%' })
      })

      it('its content is never wider than the bubble', () => {
        expect(one(CONTENT)).toHaveStyle({ maxWidth: '100%' })
      })

      it('its content has a border', () => {
        expect(one(CONTENT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
      })

      it('its text is small', () => {
        expectStyle(CONTENT, { fontSize: text('sm') })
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
        await render(Bubble, { props: { text: 'Can you send me the report?' } })
        expect(one(CONTENT)!.textContent).toBe('Can you send me the report?')
      })
    })

    describe('with text empty', () => {
      it.each(['', undefined])('the content renders, empty, with %j', async (empty) => {
        await render(Bubble, { props: { text: empty } })
        expect(one(CONTENT)!.textContent).toBe('')
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewBubble({ variant: 'solid', as: 'button' }))
      })

      it('its content has rounded corners and padding', () => {
        expectStyle(CONTENT, {
          borderRadius: radius('2xl'),
          paddingInline: spacing(3),
          paddingBlock: spacing(2),
        })
      })

      it('it has no visible border', () => {
        expect(one(CONTENT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color', () => {
        expectStyle(CONTENT, { backgroundColor: 'var(--bubble-color)' })
      })

      it("its text is in the color's foreground", () => {
        expectStyle(CONTENT, { color: 'var(--bubble-color-foreground)' })
      })

      it('when pressable, its background is the color at 90% on hover', async () => {
        await force('hover')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 90) })
      })

      it('when pressable, its background is the color at 80% on press', async () => {
        await force('active')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 80) })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewBubble({ variant: 'outline', as: 'button' }))
      })

      it('its content has rounded corners and padding', () => {
        expectStyle(CONTENT, {
          borderRadius: radius('2xl'),
          paddingInline: spacing(3),
          paddingBlock: spacing(2),
        })
      })

      it('it has a border in the text tone at 40%', () => {
        expectStyle(CONTENT, { borderColor: alpha('--bubble-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(CONTENT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(CONTENT, { color: 'var(--bubble-color-text)' })
      })

      it('when pressable, its background is the color at 10% on hover', async () => {
        await force('hover')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 10) })
      })

      it('when pressable, its background is the color at 20% on press', async () => {
        await force('active')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 20) })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewBubble({ variant: 'subtle', as: 'button' }))
      })

      it('its content has rounded corners and padding', () => {
        expectStyle(CONTENT, {
          borderRadius: radius('2xl'),
          paddingInline: spacing(3),
          paddingBlock: spacing(2),
        })
      })

      it('it has a border in the text tone at 20%', () => {
        expectStyle(CONTENT, { borderColor: alpha('--bubble-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(CONTENT, { color: 'var(--bubble-color-text)' })
      })

      it('when pressable, its background is the color at 15% on hover', async () => {
        await force('hover')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 15) })
      })

      it('when pressable, its background is the color at 25% on press', async () => {
        await force('active')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 25) })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewBubble({ variant: 'soft', as: 'button' }))
      })

      it('its content has rounded corners and padding', () => {
        expectStyle(CONTENT, {
          borderRadius: radius('2xl'),
          paddingInline: spacing(3),
          paddingBlock: spacing(2),
        })
      })

      it('it has no visible border', () => {
        expect(one(CONTENT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(CONTENT, { color: 'var(--bubble-color-text)' })
      })

      it('when pressable, its background is the color at 20% on hover', async () => {
        await force('hover')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 20) })
      })

      it('when pressable, its background is the color at 30% on press', async () => {
        await force('active')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 30) })
      })
    })

    describe('with variant plain', () => {
      beforeEach(async () => {
        await render(viewBubble({ variant: 'plain', as: 'button' }))
      })

      it('its content has square corners and no padding', () => {
        expect(one(CONTENT)).toHaveStyle({ borderRadius: '0px', padding: '0px' })
      })

      it('it has no visible border', () => {
        expect(one(CONTENT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has no background', () => {
        expect(one(CONTENT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(CONTENT, { color: 'var(--bubble-color-text)' })
      })

      it('when pressable, its background is the color at 10% on hover', async () => {
        await force('hover')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 10) })
      })

      it('when pressable, its background is the color at 20% on press', async () => {
        await force('active')
        expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 20) })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like soft with %s', async (variant) => {
        const unknown = (await render(viewBubble({ variant }))).container
        const soft = (await render(viewBubble({ variant: 'soft' }))).container
        expect(unknown.innerHTML).toBe(soft.innerHTML)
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
    describe('with align', () => {
      it('BubbleRoot receives it', async () => {
        await render(viewBubble({ align: 'end' }))
        expect(received(ROOT, BubbleRoot)).toMatchObject({ props: { align: 'end' } })
      })
    })

    describe('with align start', () => {
      beforeEach(async () => {
        await render(viewBubble({ align: 'start' }))
      })

      it('it sits at the start of its row, even in a column that centers what it holds', () => {
        expectStyle(ROOT, { marginInlineEnd: 'auto' })
      })

      it('its content sits at its start when the reactions are wider', () => {
        expect(one(ROOT)).toHaveStyle({ alignItems: 'flex-start' })
      })
    })

    describe('with align end', () => {
      beforeEach(async () => {
        await render(viewBubble({ align: 'end' }))
      })

      it('it sits at the end of its row, even in a column that centers what it holds', () => {
        expectStyle(ROOT, { marginInlineStart: 'auto' })
      })

      it('its content sits at its end when the reactions are wider', () => {
        expect(one(ROOT)).toHaveStyle({ alignItems: 'flex-end' })
      })
    })

    describe('with align unknown', () => {
      it.each(['center', undefined])('BubbleRoot receives start with %s', async (align) => {
        await render(viewBubble({ align }))
        expect(received(ROOT, BubbleRoot)).toMatchObject({ props: { align: 'start' } })
      })

      it.each(['center', undefined])('it looks like start with %s', async (align) => {
        const unknown = (await render(viewBubble({ align }))).container
        const start = (await render(viewBubble({ align: 'start' }))).container
        expect(unknown.innerHTML).toBe(start.innerHTML)
      })
    })
  })

  describe('Prop reactionsSide', () => {
    describe('with reactionsSide', () => {
      it('BubbleReactions receives it as side', async () => {
        await render(viewBubble({ reactionsSide: 'top' }))
        expect(received(REACTIONS, BubbleReactions)).toMatchObject({ props: { side: 'top' } })
      })
    })

    describe('with reactionsSide top', () => {
      it('the reactions show above the content and overlap its top edge', async () => {
        await render(viewBubble({ reactionsSide: 'top' }))
        expect(one(REACTIONS)).toHaveStyle({ order: '-9999' })
        expectStyle(REACTIONS, { marginBottom: spacing(-2) })
      })
    })

    describe('with reactionsSide bottom', () => {
      it('the reactions show below the content and overlap its bottom edge', async () => {
        await render(viewBubble({ reactionsSide: 'bottom' }))
        expect(one(REACTIONS)).toHaveStyle({ order: '0' })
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
        const unknown = (await render(viewBubble({ reactionsSide }))).container
        const bottom = (await render(viewBubble({ reactionsSide: 'bottom' }))).container
        expect(unknown.innerHTML).toBe(bottom.innerHTML)
      })
    })
  })

  describe('Prop reactionsAlign', () => {
    describe('with reactionsAlign', () => {
      it('BubbleReactions receives it as align', async () => {
        await render(viewBubble({ reactionsAlign: 'start' }))
        expect(received(REACTIONS, BubbleReactions)).toMatchObject({ props: { align: 'start' } })
      })
    })

    describe('with reactionsAlign start', () => {
      it('the reactions sit near the start of the edge', async () => {
        await render(viewBubble({ reactionsAlign: 'start' }))
        expectStyle(REACTIONS, { alignSelf: 'flex-start', marginInlineStart: spacing(3) })
      })
    })

    describe('with reactionsAlign end', () => {
      it('the reactions sit near the end of the edge', async () => {
        await render(viewBubble({ reactionsAlign: 'end' }))
        expectStyle(REACTIONS, { alignSelf: 'flex-end', marginInlineEnd: spacing(3) })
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
        const unknown = (await render(viewBubble({ reactionsAlign }))).container
        const end = (await render(viewBubble({ reactionsAlign: 'end' }))).container
        expect(unknown.innerHTML).toBe(end.innerHTML)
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
        expect(one(CONTENT)!.textContent).toBe('Can you send me the report?')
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
      describe.each(['p', 'a'])('with as %s', (as) => {
        beforeEach(async () => {
          await render(viewBubble({ as }))
        })

        it('it shows no pointer', () => {
          expect(one(CONTENT)).not.toHaveStyle({ cursor: 'pointer' })
        })

        it('its background does not change on hover', async () => {
          await force('hover')
          expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 10) })
        })
      })
    })

    describe('with disabled content', () => {
      describe.each([
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#report', 'aria-disabled': 'true' },
      ])('with %o', (props) => {
        beforeEach(async () => {
          await render(viewBubble(props))
        })

        it('it shows a not-allowed cursor', () => {
          expect(one(CONTENT)).toHaveStyle({ cursor: 'not-allowed' })
        })

        it('its background does not change on hover', async () => {
          await force('hover')
          expectStyle(CONTENT, { backgroundColor: alpha('--bubble-color', 10) })
        })

        it('it is faded', () => {
          expect(one(CONTENT)).toHaveStyle({ opacity: '0.5' })
        })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<BubbleProps>([{ text: 'Can you send me the report?' }, { text: undefined }])(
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
      beforeEach(async () => {
        await render(viewBubble())
      })

      it('the slot content shows in a div, after the content and not inside it', () => {
        expect(one(REACTIONS)!.tagName).toBe('DIV')
        expect(one(CONTENT)!.nextElementSibling).toBe(one(REACTIONS))
        expect(one(REACTIONS)!.innerHTML).toBe('<b>Like</b>')
      })

      it('it is a row with a small gap, centered vertically', () => {
        expect(one(REACTIONS)).toHaveStyle({ display: 'flex', alignItems: 'center' })
        expectStyle(REACTIONS, { gap: spacing(1) })
      })

      it('it is a pill', () => {
        expectStyle(REACTIONS, {
          minHeight: spacing(6),
          borderRadius: radius('full'),
          paddingInline: spacing(2),
        })
      })

      it('it is over the content, not behind it', () => {
        expect(one(REACTIONS)).toHaveStyle({ zIndex: '10' })
      })

      it('it stays under what covers the bubble, even with its z-index', () => {
        expect(one(ROOT)).toHaveStyle({ isolation: 'isolate' })
      })

      it('it has a border', () => {
        expect(one(REACTIONS)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(REACTIONS, { borderColor: themeColor('border') })
      })

      it('it has a light shadow, and a ring in the card color that sets it off', () => {
        expectStyle(REACTIONS, {
          boxShadow: `0 0 0 2px ${themeColor('card')}, ${shadow('xs')}`,
        })
      })

      it('it has the card background and text', () => {
        expectStyle(REACTIONS, {
          backgroundColor: themeColor('card'),
          color: themeColor('card-foreground'),
        })
      })

      it('its text is extra small', () => {
        expectStyle(REACTIONS, { fontSize: text('xs') })
      })

      it('its text stays on one line', () => {
        expect(one(REACTIONS)).toHaveStyle({ whiteSpace: 'nowrap' })
      })
    })

    describe('with reactions slot and a button', () => {
      it('the pill has no padding around it', async () => {
        await render(() => (
          <Bubble text="Ok">{{ reactions: () => <button type="button">Retry</button> }}</Bubble>
        ))
        expect(one(REACTIONS)).toHaveStyle({ padding: '0px' })
      })
    })

    describe('without reactions slot', () => {
      it('there are no reactions', async () => {
        await render(Bubble, { props: { text: 'Can you send me the report?' } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(REACTIONS)).toBeNull()
      })
    })
  })
})
