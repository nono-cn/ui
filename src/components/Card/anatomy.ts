import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const card = definePrimitive({
  name: 'card',
  options: {},
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    header: slot({}),
    title: slot({}),
    description: slot({}),
    action: slot({}),
    content: slot({}),
    footer: slot({}),
  }),
})

const parts = createParts(card, {
  root: 'div',
  header: 'div',
  title: 'div',
  description: 'div',
  action: 'div',
  content: 'div',
  footer: 'div',
})

const CardRoot = parts.Root
const CardHeader = parts.Header
const CardTitle = parts.Title
const CardDescription = parts.Description
const CardAction = parts.Action
const CardContent = parts.Content
const CardFooter = parts.Footer

export { CardRoot, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter }
