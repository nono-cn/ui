import { FieldDescription, FieldGroup, FieldLegend, FieldSet } from '@ui-sdk/vue/field'
import { propsOf } from '@/composables/useUi'
import type { FieldSetUi } from '@/components/FieldSet/types'

export const fieldSetAttrsExclude: readonly string[] = ['disabled']

export const fieldSetUiExclude = {
  root: propsOf(FieldSet),
  legend: propsOf(FieldLegend),
  description: propsOf(FieldDescription),
  group: propsOf(FieldGroup),
} satisfies Record<keyof FieldSetUi, readonly string[]>
