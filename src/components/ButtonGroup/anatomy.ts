import { definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'
import { buttonGroupDefaults } from '@/components/ButtonGroup/constants'
import type { ButtonGroupOrientation } from '@/components/ButtonGroup/types'

export type ButtonGroupOptions = {
  orientation?: ButtonGroupOrientation
} & PrimitiveOptions

export const buttonGroup = definePrimitive({
  name: 'button-group',
  options: { orientation: 'string' },
  state: (options: ButtonGroupOptions) => ({
    orientation: options.orientation ?? buttonGroupDefaults.orientation,
  }),
  sync: (options) => ({ orientation: options.orientation ?? buttonGroupDefaults.orientation }),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      role: 'group',
      state: (state) => ({ orientation: state.orientation }),
      attrs: (state) => ({ 'data-orientation': state.orientation }),
    }),
  }),
  agent: { actions: [] },
})

const parts = createParts(buttonGroup, { root: 'div' })

const ButtonGroupRoot = parts.Root

export { ButtonGroupRoot }
