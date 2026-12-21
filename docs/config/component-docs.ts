import type { Component } from 'vue'

export interface ApiTableRow {
  name: string
  type: string
  typeLink?: string | string[]
  typePre?: boolean
  default?: string
  description: string
  required?: boolean
}

export interface ApiUiRow {
  name: string
  type: string
  typeLink?: string | string[]
  kept: string
}

export interface ApiTypeRow {
  name: string
  type: string
  typeLink?: string | string[]
  typePre?: boolean
  fields?: ApiTableRow[]
  ui?: ApiUiRow[]
}

export function typeAnchor(name: string) {
  return name.replace(/(?<=[a-z0-9])[A-Z]/g, (letter) => `-${letter}`).toLowerCase()
}

export const uiInfo =
  'Pass HTML attributes to each node with ui.<node>, a function that returns them. Target a node with its data-ui. Classes are merged with the defaults and win on conflict, styles are combined, and other attributes replace the default. Attributes passed to the component win over ui.root. Events (on*), data-ui and data-slot are always left out, and each node keeps the attributes in Not overridable even when ui returns them.'

export interface ComponentApiConfig {
  props: ApiTableRow[]
  emits: ApiTableRow[]
  slots: ApiTableRow[]
  expose: ApiTableRow[]
  types?: ApiTypeRow[]
}

export type ExampleState = Record<string, string>

const exampleSource = Symbol('example-source')

export interface ExampleSource {
  [exampleSource]: string
  value: unknown
}

export function withSource(source: string, value: unknown): ExampleSource {
  return { [exampleSource]: source, value }
}

export function sourceOf(value: unknown): string | undefined {
  return typeof value === 'object' && value !== null && exampleSource in value
    ? (value as ExampleSource)[exampleSource]
    : undefined
}

export function runtimeValue(value: unknown): unknown {
  if (sourceOf(value) !== undefined) return (value as ExampleSource).value
  if (Array.isArray(value)) return value.map(runtimeValue)
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, runtimeValue(item)]))
  }
  return value
}

export type ExampleValue =
  | string
  | number
  | boolean
  | ExampleValue[]
  | (() => ExampleValue)
  | ExampleSource
  | { [key: string]: ExampleValue }

export type ExampleProps = Record<string, ExampleValue>

export interface ExampleControl {
  key: string
  label: string
  type: 'select'
  options?: readonly string[]
  default: string
  visible?: (state: ExampleState) => boolean
}

export interface ExampleHandler {
  event: string
  name: string
  source: string
  handler: (...args: never[]) => unknown
}

export interface ComponentExampleConfig {
  title: string
  description: string
  controls?: ExampleControl[]
  props: (state: ExampleState) => ExampleProps
  handlers?: ExampleHandler[]
  slot?: ExampleSlotContent | ExampleSlotContent[]
  previewClass?: string
}

interface ExampleSlotTarget {
  slot?: string
}

export interface ExampleSlotListener {
  event: string
  source: string
  handler: (slotProps: Record<string, unknown>) => unknown
}

export interface ExampleComponentSlot extends ExampleSlotTarget {
  name: string
  component: Component | string
  props: ExampleProps
  slotProps?: string[]
  listeners?: ExampleSlotListener[]
  children?: ExampleSlotContent[]
}

export interface ExampleTextSlot extends ExampleSlotTarget {
  text: string
}

export type ExampleSlotContent = ExampleComponentSlot | ExampleTextSlot

export interface ComponentAccessibilityConfig {
  title: string
  description: string
  table?: { columns: string[]; rows: string[][] }
}

export interface ComponentSnapshotsConfig {
  cases?: string
  preview?: string
  live?: boolean
}

export interface ComponentDocConfig {
  slug: string
  title: string
  description: string
  component: Component
  slot?: ExampleSlotContent | ExampleSlotContent[]
  usage: ComponentExampleConfig[]
  examples: ComponentExampleConfig[]
  accessibility: ComponentAccessibilityConfig[]
  api: ComponentApiConfig
  snapshots?: ComponentSnapshotsConfig
}
