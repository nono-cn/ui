import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const status = definePrimitive({
  name: 'status',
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
        ...(props.ariaLabel == null && props.ariaLabelledby == null
          ? { 'aria-hidden': 'true' }
          : { role: 'img' }),
        'aria-label': props.ariaLabel,
        'aria-labelledby': props.ariaLabelledby,
      }),
    }),
    ping: slot({}),
  }),
})

const parts = createParts(status, {
  root: 'span',
  ping: 'span',
})

const StatusRoot = parts.Root
const StatusPing = parts.Ping

export { StatusRoot, StatusPing }
