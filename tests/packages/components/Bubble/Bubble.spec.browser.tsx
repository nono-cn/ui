import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Bubble,
  bubbleReactionsAttrsExclude,
  bubbleReactionsSides,
  bubbleRootAttrsExclude,
  type BubbleProps,
} from '@nono/ui'
import { BubbleReactions, BubbleRoot } from '@/components/Bubble/anatomy'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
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
      it('it is a div', async () => {
        await render(Bubble)
        expect(one(ROOT)!.tagName).toBe('DIV')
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
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like soft with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'soft' })
      })
    })
  })

  describe('Prop color', () => {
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
    describe('with align end', () => {
      it('BubbleRoot receives it', async () => {
        await render(viewBubble({ align: 'end' }))
        expect(received(ROOT, BubbleRoot)).toMatchObject({ align: 'end' })
      })
    })

    describe('with align unknown', () => {
      it.each(['center', undefined])('BubbleRoot receives start with %s', async (align) => {
        await render(viewBubble({ align }))
        expect(received(ROOT, BubbleRoot)).toMatchObject({ align: 'start' })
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
        expect(received(REACTIONS, BubbleReactions)).toMatchObject({ side: 'top' })
      })
    })

    describe('with reactionsSide unknown', () => {
      it.each(['left', undefined])(
        'BubbleReactions receives bottom as side with %s',
        async (reactionsSide) => {
          await render(viewBubble({ reactionsSide }))
          expect(received(REACTIONS, BubbleReactions)).toMatchObject({ side: 'bottom' })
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
        expect(received(REACTIONS, BubbleReactions)).toMatchObject({ align: 'start' })
      })
    })

    describe('with reactionsAlign unknown', () => {
      it.each(['center', undefined])(
        'BubbleReactions receives end as align with %s',
        async (reactionsAlign) => {
          await render(viewBubble({ reactionsAlign }))
          expect(received(REACTIONS, BubbleReactions)).toMatchObject({ align: 'end' })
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
          expect(getComputedStyle(one(CONTENT)!).cursor).toBe('pointer')
        })

        it('its colors and its ring change smoothly', () => {
          expect(getComputedStyle(one(CONTENT)!).transitionProperty).toBe(
            'color, background-color, border-color, box-shadow',
          )
        })
      })
    })

    describe('with content that cannot be pressed', () => {
      it.each(['p', 'a'])('it shows no pointer with %s', async (as) => {
        await render(viewBubble({ as }))
        expect(getComputedStyle(one(CONTENT)!).cursor).not.toBe('pointer')
      })
    })

    describe('with disabled content', () => {
      it.each([
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#report', 'aria-disabled': 'true' },
      ])('it shows a not-allowed cursor with %o', async (props) => {
        await render(viewBubble(props))
        expect(getComputedStyle(one(CONTENT)!).cursor).toBe('not-allowed')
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
    })

    describe('with reactions slot and a button', () => {
      it.each(bubbleReactionsSides)('the bubble grows to hold it with %s', async (side) => {
        await render(() => (
          <Bubble text={text} reactionsSide={side}>
            {{ reactions: () => <button style="height: 5rem">Retry</button> }}
          </Bubble>
        ))
        const bubble = one(ROOT)!.getBoundingClientRect()
        const reactions = one(REACTIONS)!.getBoundingClientRect()
        expect(reactions.top).toBeGreaterThanOrEqual(bubble.top)
        expect(reactions.bottom).toBeLessThanOrEqual(bubble.bottom)
      })
    })

    describe('without reactions slot', () => {
      it('there are no reactions', async () => {
        await render(Bubble, { props: { text } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(REACTIONS)).toBeNull()
      })
    })
  })
})
