export const stepperOrientations = ['horizontal', 'vertical'] as const

export const stepperSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const stepperStepStates = ['complete', 'current', 'upcoming'] as const

export const stepperDefaults = {
  orientation: 'horizontal',
  linear: true,
  keepMounted: false,
  color: 'primary',
  size: 'md',
} as const
