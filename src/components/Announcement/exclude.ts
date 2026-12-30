import { propsOf } from '@/composables/useUi'
import {
  AnnouncementBadge,
  AnnouncementRoot,
  AnnouncementTitle,
} from '@/components/Announcement/anatomy'
import type { AnnouncementUi } from '@/components/Announcement/types'
import Icon from '@/components/Icon/Icon.vue'

export const announcementUiExclude = {
  root: propsOf(AnnouncementRoot).filter((p) => p !== 'role'),
  badge: propsOf(AnnouncementBadge),
  icon: propsOf(Icon),
  label: propsOf(AnnouncementTitle),
  trailing: [],
} satisfies Record<keyof AnnouncementUi, readonly string[]>
