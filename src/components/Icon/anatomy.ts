import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

interface IconRootProps {
  ariaLabel?: string
  ariaLabelledby?: string
  role?: unknown
  ariaHidden?: unknown
}

const isNamed = (props: IconRootProps) => Boolean(props.ariaLabel || props.ariaLabelledby)

export const icon = definePrimitive({
  name: 'icon',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot<IconRootProps>({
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
  }),
})

const parts = createParts(icon, {
  root: 'svg',
})

const IconRoot = parts.Root

export { IconRoot }
