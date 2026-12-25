import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const icon = definePrimitive({
  name: 'icon',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot<{
      ariaLabel?: string
      ariaLabelledby?: string
      role?: unknown
      ariaHidden?: unknown
    }>({
      // role and ariaHidden are never read: declaring them keeps the ones passed out of the attrs.
      props: {
        ariaLabel: 'string',
        ariaLabelledby: 'string',
        role: 'value',
        ariaHidden: 'value',
      },
      attrs: (_, { props }) => ({
        ...(props.ariaLabel || props.ariaLabelledby ? { role: 'img' } : { 'aria-hidden': 'true' }),
        'aria-label': props.ariaLabel || undefined,
        'aria-labelledby': props.ariaLabelledby || undefined,
      }),
    }),
  }),
})

const parts = createParts(icon, {
  root: 'svg',
})

const IconRoot = parts.Root

export { IconRoot }
