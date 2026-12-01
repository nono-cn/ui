import type { UiResolver } from '@/composables/useUi'

export interface FieldSetUi {
  root?: UiResolver
  legend?: UiResolver
  description?: UiResolver
  group?: UiResolver
}

export interface FieldSetProps {
  legend?: string
  description?: string
  disabled?: boolean
  ui?: FieldSetUi
}

export interface FieldSetSlots {
  default?(): unknown
  legend?(): unknown
  description?(): unknown
}
