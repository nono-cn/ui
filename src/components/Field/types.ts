import type { fieldSizes } from '@/components/Field/constants'
import type { UiResolver } from '@/composables/useUi'

export type FieldSize = (typeof fieldSizes)[number]

export interface FieldUi {
  root?: UiResolver
  header?: UiResolver
  label?: UiResolver
  hint?: UiResolver
  description?: UiResolver
  container?: UiResolver
  error?: UiResolver
}

export interface FieldProps {
  label?: string
  description?: string
  hint?: string
  error?: string | boolean
  name?: string
  disabled?: boolean
  size?: FieldSize
  ui?: FieldUi
}

export interface FieldSlots {
  default?(): unknown
  label?(): unknown
  hint?(): unknown
  description?(): unknown
  error?(props: { message: string }): unknown
}
