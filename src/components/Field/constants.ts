export const fieldVariantNames = ['list', 'card'] as const

export const fieldSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const fieldOrientations = ['vertical', 'horizontal'] as const

export const fieldIndicators = ['start', 'end'] as const

export const fieldDefaults = {
  variant: 'list',
  color: 'primary',
  size: 'md',
  orientation: 'vertical',
  indicator: 'start',
} as const
