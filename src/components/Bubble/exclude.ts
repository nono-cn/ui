import { propsOf } from '@/composables/useUi'
import type { BubbleUi } from '@/components/Bubble/types'
import { BubbleContent, BubbleReactions, BubbleRoot } from '@/components/Bubble/anatomy'

export const bubbleRootAttrsExclude: readonly string[] = ['data-align']

export const bubbleReactionsAttrsExclude: readonly string[] = ['data-side', 'data-align']

export const bubbleUiExclude = {
  root: propsOf(BubbleRoot),
  content: propsOf(BubbleContent),
  reactions: propsOf(BubbleReactions),
} satisfies Record<keyof BubbleUi, readonly string[]>
