import { FieldDescription, FieldError, FieldLabel, Field as FieldRoot } from '@ui-sdk/vue/field'
import { propsOf } from '@/composables/useUi'
import type { FieldUi } from '@/components/Field/types'

export const fieldUiExclude = {
  root: propsOf(FieldRoot),
  body: [],
  header: [],
  label: propsOf(FieldLabel),
  hint: [],
  description: propsOf(FieldDescription),
  container: [],
  error: propsOf(FieldError),
} satisfies Record<keyof FieldUi, readonly string[]>
