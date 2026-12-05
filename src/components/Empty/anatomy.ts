import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const empty = definePrimitive({
  name: 'empty',
  options: {},
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    header: slot({}),
    media: slot({}),
    title: slot({}),
    description: slot({}),
    content: slot({}),
  }),
})

const parts = createParts(empty, {
  root: 'div',
  header: 'div',
  media: 'div',
  title: 'div',
  description: 'div',
  content: 'div',
})

const EmptyRoot = parts.Root
const EmptyHeader = parts.Header
const EmptyMedia = parts.Media
const EmptyTitle = parts.Title
const EmptyDescription = parts.Description
const EmptyContent = parts.Content

export { EmptyRoot, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent }
