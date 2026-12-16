export const radioGroupOrientations = ['horizontal', 'vertical'] as const

export const radioGroupVariantNames = ['list', 'card', 'table'] as const

export const radioGroupIndicators = ['start', 'end', 'hidden'] as const

export const radioGroupSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const radioGroupDefaults = {
  orientation: 'vertical',
  variant: 'list',
  indicator: 'start',
  color: 'primary',
  size: 'md',
} as const
