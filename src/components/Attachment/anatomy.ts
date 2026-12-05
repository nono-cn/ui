import { createController, definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'
import type { AttachmentStatus } from '@/components/Attachment/types'

export type AttachmentController = {
  close: () => boolean
}

export function createAttachmentController() {
  return createController<AttachmentController>()
}

export type AttachmentOptions = {
  status?: AttachmentStatus
  closable?: boolean
  onClose?: () => void
  controller?: AttachmentController
} & PrimitiveOptions

export const attachment = definePrimitive({
  name: 'attachment',
  options: {
    status: 'string',
    closable: 'boolean',
    onClose: 'callback',
    controller: 'value',
  },
  state: (options: AttachmentOptions) => ({
    status: options.status ?? 'idle',
    titled: false,
  }),
  sync: (options) => ({ status: options.status ?? 'idle' }),
  api(context) {
    function close() {
      const { closable, onClose } = context.options()
      if (!closable) return false
      onClose?.()
      return true
    }

    return { close }
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        'aria-busy': state.status === 'uploading' ? 'true' : undefined,
        'data-status': state.status,
      }),
    }),
    media: slot({}),
    content: slot({}),
    title: slot({
      attrs: (state, { id }) => ({ id: `${id}-title` }),
      bind: (el, { store }) => {
        store.set({ titled: true })
        return () => store.set({ titled: false })
      },
    }),
    description: slot({}),
    actions: slot({}),
    close: slot<{ label?: string }>({
      props: { label: 'string' },
      attrs: (state, { id, props }) => ({
        type: 'button',
        id: `${id}-close`,
        'aria-label': props.label,
        'aria-labelledby': state.titled ? `${id}-close ${id}-title` : undefined,
      }),
      press: ({ api }) => api.close(),
    }),
  }),
  agent: { actions: ['close'] },
})

const parts = createParts(attachment, {
  root: 'div',
  media: 'div',
  content: 'div',
  title: 'span',
  description: 'span',
  actions: 'div',
  close: 'button',
})

const AttachmentRoot = parts.Root
const AttachmentMedia = parts.Media
const AttachmentContent = parts.Content
const AttachmentTitle = parts.Title
const AttachmentDescription = parts.Description
const AttachmentActions = parts.Actions
const AttachmentClose = parts.Close

export {
  AttachmentRoot,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentClose,
}
