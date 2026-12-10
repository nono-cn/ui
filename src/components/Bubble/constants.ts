export const bubbleVariantNames = ['solid', 'outline', 'subtle', 'soft', 'plain'] as const

export const bubbleAligns = ['start', 'end'] as const

export const bubbleReactionsSides = ['top', 'bottom'] as const

export const bubbleReactionsAligns = ['start', 'end'] as const

export const bubbleDefaults = {
  variant: 'soft',
  color: 'primary',
  align: 'start',
  reactionsSide: 'bottom',
  reactionsAlign: 'end',
  as: 'div',
} as const
