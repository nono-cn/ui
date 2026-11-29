export const attachmentSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const attachmentVariantNames = ['card', 'thumbnail'] as const

export const attachmentOrientations = ['horizontal', 'vertical'] as const

export const attachmentStatuses = ['idle', 'uploading', 'error'] as const

export const attachmentDefaults = {
  variant: 'card',
  size: 'md',
  radius: 'lg',
  orientation: 'horizontal',
  status: 'idle',
  icon: 'file',
  closable: false,
  loadingIcon: 'spinner',
  errorIcon: 'error',
} as const
