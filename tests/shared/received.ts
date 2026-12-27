import type { Component, ComponentInternalInstance } from 'vue'
import { one } from '@test/shared/dom'

type RenderedElement = Element & { __vueParentComponent?: ComponentInternalInstance }

// Vue only links an element to its component in development, which is how the tests run.
export function received(selector: string, part: Component) {
  let instance = (one(selector) as RenderedElement | null)?.__vueParentComponent ?? null
  while (instance && instance.type !== part) instance = instance.parent
  if (!instance) return undefined
  return { props: instance.props, attrs: instance.attrs }
}
