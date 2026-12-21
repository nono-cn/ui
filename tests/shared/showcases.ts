import { h, type Component, type VNodeChild } from 'vue'

export interface ShowcaseConfig {
  props?: Record<string, unknown>
  slots?: Record<string, () => VNodeChild>
  wrap?: (child: VNodeChild) => VNodeChild
  until?: (element: Element) => boolean
  act?: (element: Element) => void | Promise<void>
}

export type Showcase = [title: string, config: ShowcaseConfig]

export interface Showcases {
  component: Component
  cases: Showcase[]
}

export const renderShowcase = (component: Component, { props, slots, wrap }: ShowcaseConfig) => {
  const child = h(component, props, slots)
  return wrap ? wrap(child) : child
}
