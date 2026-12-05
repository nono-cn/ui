import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const bubble = definePrimitive({
  name: 'bubble',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    content: slot({}),
    reactions: slot({}),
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
