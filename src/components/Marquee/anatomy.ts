import { definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'
import type { marqueeOrientations } from '@/components/Marquee/constants'

export type MarqueeOptions = {
  orientation?: (typeof marqueeOrientations)[number]
  paused?: boolean
} & PrimitiveOptions

export const marquee = definePrimitive({
  name: 'marquee',
  options: {
    orientation: 'string',
    paused: 'boolean',
  },
  state: (options: MarqueeOptions) => ({
    orientation: options.orientation ?? 'horizontal',
    paused: options.paused ?? false,
  }),
  sync: (options) => ({
    orientation: options.orientation ?? 'horizontal',
    paused: options.paused ?? false,
  }),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        'data-orientation': state.orientation,
        ...(state.paused ? { 'data-paused': '' } : {}),
      }),
    }),
    item: slot<{ clone?: boolean }>({
      props: { clone: 'boolean' },
      attrs: (_state, { props }) =>
        props.clone ? { 'aria-hidden': 'true', inert: '', 'data-clone': '' } : {},
    }),
  }),
})

const parts = createParts(marquee, {
  root: 'div',
  item: 'div',
})

const MarqueeRoot = parts.Root
const MarqueeItem = parts.Item

export { MarqueeRoot, MarqueeItem }
