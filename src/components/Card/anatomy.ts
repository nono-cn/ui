import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const card = definePrimitive({
  name: 'card',
  options: {},
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    media: slot({}),
    header: slot({}),
    title: slot({}),
    description: slot({}),
    content: slot({}),
    footer: slot({}),
  }),
})

const parts = createParts(card, {
  root: 'div',
  media: 'div',
  header: 'div',
  title: 'h3',
  description: 'div',
  content: 'div',
  footer: 'div',
})

const CardRoot = parts.Root
const CardMedia = parts.Media
const CardHeader = parts.Header
const CardTitle = parts.Title
const CardDescription = parts.Description
const CardContent = parts.Content
const CardFooter = parts.Footer

export { CardRoot, CardMedia, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
