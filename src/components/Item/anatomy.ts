import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const item = definePrimitive({
  name: 'item',
  options: {},
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    media: slot({}),
    content: slot({}),
    title: slot({}),
    description: slot({}),
    actions: slot({}),
  }),
})

const parts = createParts(item, {
  root: 'div',
  media: 'div',
  content: 'div',
  title: 'div',
  description: 'div',
  actions: 'div',
})

const ItemRoot = parts.Root
const ItemMedia = parts.Media
const ItemContent = parts.Content
const ItemTitle = parts.Title
const ItemDescription = parts.Description
const ItemActions = parts.Actions

export { ItemRoot, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions }
