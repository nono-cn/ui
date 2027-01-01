import type { ValidityKey } from '@ui-sdk/core/field'
import type {
  fieldIndicators,
  fieldOrientations,
  fieldSizes,
  fieldVariantNames,
} from '@/components/Field/constants'
import type { UiResolver } from '@/composables/useUi'

export type FieldVariant = (typeof fieldVariantNames)[number]

export type FieldSize = (typeof fieldSizes)[number]

export type FieldOrientation = (typeof fieldOrientations)[number]

export type FieldIndicator = (typeof fieldIndicators)[number]

export interface FieldErrorItem {
  message: string
  match?: boolean | ValidityKey
}

export interface FieldUi {
  root?: UiResolver
  body?: UiResolver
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
  invalid?: boolean
  errors?: FieldErrorItem[]
  name?: string
  disabled?: boolean
  variant?: FieldVariant
  color?: string
  size?: FieldSize
  orientation?: FieldOrientation
  indicator?: FieldIndicator
  ui?: FieldUi
}

export interface FieldSlots {
  default?(): unknown
  label?(): unknown
  hint?(): unknown
  description?(): unknown
  error?(props: { message: string }): unknown
}
