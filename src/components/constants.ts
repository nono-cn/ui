export const themeColors = ['primary', 'neutral', 'info', 'success', 'warning', 'error'] as const

export type ThemeColor = (typeof themeColors)[number]
