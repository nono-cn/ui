export const menuSides = ['top', 'right', 'bottom', 'left'] as const

export const menuAligns = ['start', 'center', 'end'] as const

export const menuSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const menuDefaults = {
  side: 'bottom',
  align: 'start',
  modal: 'pointer',
  size: 'md',
  radius: 'md',
} as const
