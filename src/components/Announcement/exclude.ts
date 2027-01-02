import { propsExcept, propsOf } from '@/composables/useUi'
import { AnnouncementRoot } from '@/components/Announcement/anatomy'
import type { AnnouncementUi } from '@/components/Announcement/types'
import Icon from '@/components/Icon/Icon.vue'

export const announcementUiExclude = {
  root: propsExcept(AnnouncementRoot, ['role']),
  badge: [],
  icon: propsOf(Icon),
  badgeLabel: [],
  label: [],
} satisfies Record<keyof AnnouncementUi, readonly string[]>
