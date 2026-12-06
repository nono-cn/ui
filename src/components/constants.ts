export const themeColors = [
  'primary',
  'secondary',
  'neutral',
  'info',
  'success',
  'warning',
  'error',
] as const

export type ThemeColor = (typeof themeColors)[number]
