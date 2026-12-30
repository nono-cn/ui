export const announcementSizes = ['md', 'lg', 'xl'] as const

export const announcementVariantNames = ['solid', 'outline', 'plain', 'subtle', 'soft'] as const

export const announcementDefaults = {
  variant: 'solid',
  color: 'primary',
  size: 'md',
  as: 'div',
} as const
