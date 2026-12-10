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
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const attachmentUiExclude = {
  root: propsOf(AttachmentRoot),
  media: propsOf(AttachmentMedia),
  image: [],
  icon: propsOfIcon,
  status: [],
  loadingIcon: propsOfIcon,
  errorIcon: propsOfIcon,
  body: propsOf(AttachmentContent),
  label: propsOf(AttachmentTitle),
  description: propsOf(AttachmentDescription),
  actions: propsOf(AttachmentActions),
} satisfies Record<keyof AttachmentUi, readonly string[]>
