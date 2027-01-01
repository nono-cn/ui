import { useFieldControl } from '@ui-sdk/vue/field'
import { computed, inject, provide, toValue, type InjectionKey, type MaybeRefOrGetter } from 'vue'
import type { FieldSize } from '@/components/Field/types'

export interface FieldContext {
  size: () => FieldSize
  color: () => string | undefined
}

export interface FormFieldControlOptions {
  size?: MaybeRefOrGetter<string | undefined>
  color?: MaybeRefOrGetter<string | undefined>
  name?: MaybeRefOrGetter<string | undefined>
}

const fieldKey: InjectionKey<FieldContext> = Symbol('field')

export function provideField(context: FieldContext) {
  provide(fieldKey, context)
}

export function useFormFieldControl(options: FormFieldControlOptions = {}) {
  const context = inject(fieldKey, null)
  const field = useFieldControl()

  return {
    size: computed<string | undefined>(() => toValue(options.size) ?? context?.size()),
    color: computed(() => toValue(options.color) ?? context?.color()),
    name: computed(() => field?.name() ?? toValue(options.name)),
    attrs: (own: Record<string, unknown> = {}) => (field ? field.props(own) : own),
  }
}
