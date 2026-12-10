import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'
import { bubbleDefaults } from '@/components/Bubble/constants'
import type {
  BubbleAlign,
  BubbleReactionsAlign,
  BubbleReactionsSide,
} from '@/components/Bubble/types'

export const bubble = definePrimitive({
  name: 'bubble',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot<{ align?: BubbleAlign }>({
      props: { align: 'string' },
      attrs: (_, { props }) => ({ 'data-align': props.align ?? bubbleDefaults.align }),
    }),
    content: slot({}),
    reactions: slot<{ side?: BubbleReactionsSide; align?: BubbleReactionsAlign }>({
      props: { side: 'string', align: 'string' },
      attrs: (_, { props }) => ({
        'data-side': props.side ?? bubbleDefaults.reactionsSide,
        'data-align': props.align ?? bubbleDefaults.reactionsAlign,
      }),
    }),
  }),
})

const parts = createParts(bubble, {
  root: 'div',
  content: 'div',
  reactions: 'div',
})

const BubbleRoot = parts.Root
const BubbleContent = parts.Content
const BubbleReactions = parts.Reactions

export { BubbleRoot, BubbleContent, BubbleReactions }
