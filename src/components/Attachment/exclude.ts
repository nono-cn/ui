import { propsOf } from '@/composables/useUi'
import type { AttachmentUi } from '@/components/Attachment/types'
import {
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentRoot,
  AttachmentTitle,
} from '@/components/Attachment/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const attachmentUiExclude = {
  root: propsOf(AttachmentRoot),
  media: propsOf(AttachmentMedia),
  image: [],
  icon: propsOf(Icon),
  status: [],
  loadingIcon: propsOf(Icon),
  errorIcon: propsOf(Icon),
  body: propsOf(AttachmentContent),
  label: propsOf(AttachmentTitle),
  description: propsOf(AttachmentDescription),
  actions: propsOf(AttachmentActions),
} satisfies Record<keyof AttachmentUi, readonly string[]>
