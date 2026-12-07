import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const status = definePrimitive({
  name: 'status',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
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
