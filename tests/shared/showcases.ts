import { h, type Component, type VNodeChild } from 'vue'

export interface ShowcaseConfig {
  props?: Record<string, unknown>
  slots?: Record<string, () => VNodeChild>
  wrap?: (child: VNodeChild) => VNodeChild
  until?: (element: Element) => boolean
}

export type Showcase = [title: string, config: ShowcaseConfig, expected?: string[]]

export interface Showcases {
  component: Component
  cases: Showcase[]
}

export const defineShowcases = (component: Component, cases: Showcase[]): Showcases => ({
  component,
  cases,
})

export const renderShowcase = (component: Component, { props, slots, wrap }: ShowcaseConfig) => {
  const child = h(component, props, slots)
  return wrap ? wrap(child) : child
}
