import { vi } from 'vitest'
import { nextTick, type Component, type ComponentInternalInstance } from 'vue'
import { one } from '@test/shared/dom'

type Given = { state: unknown; props: unknown }

type RenderedElement = Element & { __vueParentComponent?: ComponentInternalInstance }

// Vue only links an element to its component in development, which is how the tests run.
function instanceOf(selector: string, part: Component) {
  let instance = (one(selector) as RenderedElement | null)?.__vueParentComponent ?? null
  while (instance && instance.type !== part) instance = instance.parent
  return instance
}

// What we give to `part`.
export function received(selector: string, part: Component) {
  const instance = instanceOf(selector, part)
  if (!instance) return undefined
  return { props: instance.props, attrs: instance.attrs }
}

// What `part`, of ui-sdk, gives to us in its `render` slot. It renders again to see it.
export async function handed(selector: string, part: Component) {
  const instance = instanceOf(selector, part)!
  const render = vi.spyOn(instance.slots as { render: (given: Given) => unknown }, 'render')
  instance.proxy!.$forceUpdate()
  await nextTick()
  const given = render.mock.lastCall![0]
  render.mockRestore()
  return given
}

// Makes `part`, of ui-sdk, emit `event`, with a symbol for each value it declares: no copy equals it.
export function emitted(selector: string, part: Component, event: string) {
  const { emits } = part as unknown as { emits: Record<string, () => unknown> }
  const values = Array.from({ length: emits[event]!.length }, () => Symbol(event))
  instanceOf(selector, part)!.emit(event, ...values)
  return values
}
