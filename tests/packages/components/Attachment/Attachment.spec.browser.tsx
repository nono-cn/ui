import { describe, expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, ref } from 'vue'
import landscapeImage from '@docs/assets/landscape.svg'
import {
  Attachment,
  attachmentOrientations,
  attachmentSizes,
  attachmentStatuses,
  attachmentVariantNames,
  iconAttrsExclude,
  provideLocale,
  type AttachmentExpose,
} from '@nono/ui'
import { reactivityTests } from '@test/shared/reactivity'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const CLOSE = '[data-ui="attachment-close-button"]'

const label = 'report.pdf'
const description = 'PDF · 1.8 MB'
const image = landscapeImage
const complete = { label, description, closable: true }

const viewAttachment = (props: Record<string, unknown> = {}) => (
  <Attachment {...complete} {...props} />
)

const viewUploadingAttachment = (props: Record<string, unknown> = {}) =>
  viewAttachment({ image, status: 'uploading', ...props })

const rootKept = ['aria-busy', 'data-status']

const RemoveMessage = defineComponent({
  setup(_, { slots }) {
    provideLocale('en', { messages: { remove: 'remove-message' } })
    return () => slots.default?.()
  },
})

describe('Attachment', () => {
  describe('showcases', () => {
    snapshotShowcases(Attachment, [
      // Default
      ['every attachment', {}],
      // Label
      ['with label', { props: { label } }],
      ['with label empty', { props: { label: '', description } }],
      // Description
      ['with description', { props: { label, description } }],
      ['with description empty', { props: { label, description: '' } }],
      // Image
      ['with image', { props: { label, description, image } }],
      ['with image empty', { props: { label, description, image: '' } }],
      // Icon
      ['with icon', { props: { label, description, icon: 'image' } }],
      // Status
      ...attachmentStatuses.map((status): Showcase => [
        `with status ${status}`,
        { props: { label, description, status } },
      ]),
      ['with status unknown', { props: { label, description, status: 'done' } }],
      // Status and image
      [
        'with status uploading and image',
        { props: { label, description, image, status: 'uploading' } },
      ],
      ['with status error and image', { props: { label, description, image, status: 'error' } }],
      // Status and icons
      [
        'with status uploading and loadingIcon',
        { props: { label, description, status: 'uploading', loadingIcon: 'refresh' } },
      ],
      [
        'with status error and errorIcon',
        { props: { label, description, status: 'error', errorIcon: 'warning' } },
      ],
      // Variant
      ...attachmentVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, image, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, image, variant: 'tile' } }],
      // Variant thumbnail and status error
      [
        'with variant thumbnail and status error',
        { props: { ...complete, variant: 'thumbnail', status: 'error' } },
      ],
      // Size
      ...attachmentSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Size and variant thumbnail
      ...attachmentSizes.map((size): Showcase => [
        `with size ${size} and variant thumbnail`,
        { props: { ...complete, size, variant: 'thumbnail' } },
      ]),
      // Orientation
      ...attachmentOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { ...complete, orientation } },
      ]),
      ['with orientation unknown', { props: { ...complete, orientation: 'diagonal' } }],
      // Orientation vertical and size
      ...attachmentSizes.map((size): Showcase => [
        `with orientation vertical and size ${size}`,
        { props: { ...complete, orientation: 'vertical', size } },
      ]),
      // Orientation vertical and variant thumbnail
      [
        'with orientation vertical and variant thumbnail',
        { props: { ...complete, orientation: 'vertical', variant: 'thumbnail' } },
      ],
      // Closable
      ['with closable', { props: { label, description, closable: true } }],
      ['without closable', { props: { label, description, closable: false } }],
      ['with closable and label empty', { props: { description, closable: true } }],
      [
        'with closable and closeButton',
        { props: { ...complete, closeButton: { variant: 'soft', icon: 'trash2' } } },
      ],
      // Slots
      [
        'with media slot',
        { props: { ...complete, image, status: 'uploading' }, slots: { media: slot('media') } },
      ],
      [
        'with status slot',
        { props: { ...complete, status: 'uploading' }, slots: { status: slotDot('status') } },
      ],
      [
        'with label slot',
        { props: { description, closable: true }, slots: { label: slot('label') } },
      ],
      [
        'with description slot',
        { props: { label, closable: true }, slots: { description: slot('description') } },
      ],
      ['with content slot', { props: { ...complete }, slots: { content: slot('content') } }],
      ['with actions slot', { props: { label, description }, slots: { actions: slot('actions') } }],
      ['with close slot', { props: { ...complete }, slots: { close: slot('close') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'attachment',
      nodes: ['media', 'icon', 'body', 'label', 'description', 'actions'],
      render: viewAttachment,
      kept: { icon: iconAttrsExclude },
    })
    uiTests({
      name: 'attachment',
      nodes: ['root', 'image', 'status', 'loadingIcon'],
      render: viewUploadingAttachment,
      kept: { root: rootKept, image: ['src'], loadingIcon: iconAttrsExclude },
    })
    uiTests({
      name: 'attachment',
      nodes: ['errorIcon'],
      render: (props) => viewAttachment({ status: 'error', ...props }),
      kept: { errorIcon: iconAttrsExclude },
    })
    attrsTests({ name: 'attachment', render: viewUploadingAttachment, kept: rootKept })
    reactivityTests({
      render: viewAttachment,
      changes: { status: ['uploading', 'error'], label: [label, ''] },
    })

    it('emits close when the close button is pressed', async () => {
      const onClose = vi.fn()
      await render(() => <Attachment {...complete} onClose={onClose} />)

      await userEvent.click(page.getByRole('button'))

      expect(onClose).toHaveBeenCalledOnce()
    })

    it('emits close when the element of the close slot is pressed', async () => {
      const onClose = vi.fn()
      await render(() => (
        <Attachment {...complete} onClose={onClose}>
          {{ close: () => <span data-testid="close">Remove</span> }}
        </Attachment>
      ))

      await userEvent.click(page.getByTestId('close'))

      expect(onClose).toHaveBeenCalledOnce()
    })

    it('passes close to the close slot, which emits close', async () => {
      const onClose = vi.fn()
      const close = ref<() => void>()
      await render(() => (
        <Attachment {...complete} onClose={onClose}>
          {{
            close: (props: { close: () => void }) => {
              close.value = props.close
              return <span>Remove</span>
            },
          }}
        </Attachment>
      ))

      close.value!()

      expect(onClose).toHaveBeenCalledOnce()
    })

    it('passes the status to the status slot', async () => {
      const status = vi.fn(() => null)
      await render(() => (
        <Attachment label={label} status="error">
          {{ status }}
        </Attachment>
      ))

      expect(status).toHaveBeenCalledWith({ status: 'error' })
    })

    it.each([
      ['emits close and returns true when closable', true, 1],
      ['returns false without emitting when not closable', false, 0],
    ])('exposes close, which %s', async (_, closable, calls) => {
      const onClose = vi.fn()
      const expose = ref<AttachmentExpose>()
      await render(() => (
        <Attachment ref={expose} label={label} closable={closable} onClose={onClose} />
      ))

      expect(expose.value!.close()).toBe(closable)
      expect(onClose).toHaveBeenCalledTimes(calls)
    })

    it('names the close button with the remove message of the locale', async () => {
      const screen = await render(() => (
        <RemoveMessage>
          <Attachment {...complete} />
        </RemoveMessage>
      ))

      expect(screen.container.querySelector(CLOSE)!.getAttribute('aria-label')).toBe(
        'remove-message',
      )
    })
  })
})
