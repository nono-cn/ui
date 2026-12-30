import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const announcement = definePrimitive({
  name: 'announcement',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot<{ role?: string }>({
      props: { role: 'string' },
      attrs: (_, { props }) => ({ role: (props.role ?? 'status') || undefined }),
    }),
    badge: slot({}),
    title: slot({}),
  }),
})

const parts = createParts(announcement, {
  root: 'div',
  badge: 'span',
  title: 'span',
})

const AnnouncementRoot = parts.Root
const AnnouncementBadge = parts.Badge
const AnnouncementTitle = parts.Title

export { AnnouncementRoot, AnnouncementBadge, AnnouncementTitle }
