import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Bubble,
  bubbleReactionsAttrsExclude,
  bubbleRootAttrsExclude,
  type BubbleProps,
} from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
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

  describe('Reactivity', () => {
    reactivityTests({
      render: viewBubble,
      changes: {
        align: ['start', 'end'],
        reactionsSide: ['bottom', 'top'],
        reactionsAlign: ['end', 'start'],
      },
    })
  })

  describe('Base', () => {
    describe('every bubble', () => {
      beforeEach(async () => {
        await render(Bubble)
      })

      it('it is a div', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('it is marked with its align', () => {
        expect(one(ROOT)).toHaveAttribute('data-align')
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
      it.each([undefined, '', '#db2777'])('it looks like primary with %j', async (color) => {
        await expectSameLook({ color }, { color: 'primary' })
      })

      it('where the theme does not define --missing, its fill is primary', async () => {
        await render(Bubble, { props: { color: 'missing' } })
        expectFill(one(ROOT)!, 'bubble', 'primary')
      })
    })
  })

  describe('Prop align', () => {
    describe('with align start', () => {
      it('it is marked as start', async () => {
        await render(viewBubble({ align: 'start' }))
        expect(one(ROOT)).toHaveAttribute('data-align', 'start')
      })
    })

    describe('with align end', () => {
      it('it is marked as end', async () => {
        await render(viewBubble({ align: 'end' }))
        expect(one(ROOT)).toHaveAttribute('data-align', 'end')
      })
    })

    describe('with align unknown', () => {
      it.each(['center', undefined])('it looks like start with %s', async (align) => {
        await expectSameLook({ align }, { align: 'start' })
      })
    })
  })

  describe('Prop reactionsSide', () => {
    describe('with reactionsSide top', () => {
      it('the reactions are marked as top', async () => {
        await render(viewBubble({ reactionsSide: 'top' }))
        expect(one(REACTIONS)).toHaveAttribute('data-side', 'top')
      })
    })

    describe('with reactionsSide bottom', () => {
      it('the reactions are marked as bottom', async () => {
        await render(viewBubble({ reactionsSide: 'bottom' }))
        expect(one(REACTIONS)).toHaveAttribute('data-side', 'bottom')
      })
    })

    describe('with reactionsSide unknown', () => {
      it.each(['left', undefined])('it looks like bottom with %s', async (reactionsSide) => {
        await expectSameLook({ reactionsSide }, { reactionsSide: 'bottom' })
      })
    })
  })

  describe('Prop reactionsAlign', () => {
    describe('with reactionsAlign start', () => {
      it('the reactions are marked as start', async () => {
        await render(viewBubble({ reactionsAlign: 'start' }))
        expect(one(REACTIONS)).toHaveAttribute('data-align', 'start')
      })
    })

    describe('with reactionsAlign end', () => {
      it('the reactions are marked as end', async () => {
        await render(viewBubble({ reactionsAlign: 'end' }))
        expect(one(REACTIONS)).toHaveAttribute('data-align', 'end')
      })
    })

    describe('with reactionsAlign unknown', () => {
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
      const cases = [{ as: 'p' }, { as: 'a' }]

      it.each(cases)('it shows no pointer with %o', async (props) => {
        await render(viewBubble(props))
        expect(getComputedStyle(one(CONTENT)!).cursor).not.toBe('pointer')
      })
    })

    describe('with disabled content', () => {
      const cases = [
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#report', 'aria-disabled': 'true' },
      ]

      it.each(cases)('it shows a not-allowed cursor with %o', async (props) => {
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

    describe('without reactions slot', () => {
      it('there are no reactions', async () => {
        await render(Bubble, { props: { text } })
        expect(one(REACTIONS)).toBeNull()
      })
    })
  })
})
