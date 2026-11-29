import { propsOf } from '@/composables/useUi'
import type { AttachmentUi } from '@/components/Attachment/types'
import Icon from '@/components/Icon/Icon.vue'

export const attachmentUiExclude = {
  root: [],
  media: [],
  image: ['src'],
  icon: propsOf(Icon),
  status: [],
  loadingIcon: propsOf(Icon),
  errorIcon: propsOf(Icon),
  body: [],
  label: [],
  description: [],
  actions: [],
} satisfies Record<keyof AttachmentUi, readonly string[]>
