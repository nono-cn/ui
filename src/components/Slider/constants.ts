export const sliderSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const sliderOrientations = ['horizontal', 'vertical'] as const

export const sliderDefaults = {
  color: 'primary',
  size: 'md',
  orientation: 'horizontal',
  min: 0,
  max: 100,
  step: 1,
} as const
