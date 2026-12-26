import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

interface StatusRootProps {
  ariaLabel?: string
  ariaLabelledby?: string
  role?: unknown
  ariaHidden?: unknown
}

const isNamed = (props: StatusRootProps) => Boolean(props.ariaLabel || props.ariaLabelledby)

export const status = definePrimitive({
  name: 'status',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot<StatusRootProps>({
      // role and ariaHidden are never read: declaring them keeps the ones passed out of the attrs.
      props: {
        ariaLabel: 'string',
        ariaLabelledby: 'string',
        role: 'value',
        ariaHidden: 'value',
      },
      role: (_, { props }) => (isNamed(props) ? 'img' : undefined),
      roles: ['img'],
      attrs: (_, { props }) => ({
        'aria-hidden': isNamed(props) ? undefined : 'true',
        'aria-label': props.ariaLabel || undefined,
        'aria-labelledby': props.ariaLabelledby || undefined,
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
