export const dialogPresentations = ['dialog', 'sheet', 'auto'] as const

export const dialogDefaults = {
  dismissible: true,
  pending: false,
  modal: true,
  presentation: 'dialog',
  fullscreen: false,
} as const
