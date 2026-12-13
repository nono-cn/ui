import { h, type Component, type VNodeChild } from 'vue'
import { FormField } from '@nono/ui'

export interface ShowcaseConfig {
  props?: Record<string, unknown>
  slots?: Record<string, () => VNodeChild>
  field?: Record<string, unknown>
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

export const renderShowcase = (component: Component, { props, slots, field }: ShowcaseConfig) =>
  field ? h(FormField, field, { default: () => h(component, props) }) : h(component, props, slots)
