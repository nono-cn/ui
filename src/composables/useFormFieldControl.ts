import { useFieldControl } from '@ui-sdk/vue/field'
import { computed, inject, provide, toValue, type InjectionKey, type MaybeRefOrGetter } from 'vue'
import type { FormFieldSize } from '@/components/FormField/types'

export interface FormFieldContext {
  size: () => FormFieldSize
}

export interface FormFieldControlOptions {
  size?: MaybeRefOrGetter<string | undefined>
  name?: MaybeRefOrGetter<string | undefined>
}

const formFieldKey: InjectionKey<FormFieldContext> = Symbol('form-field')

export function provideFormField(context: FormFieldContext) {
  provide(formFieldKey, context)
}

export function useFormFieldControl(options: FormFieldControlOptions = {}) {
  const formField = inject(formFieldKey, null)
  const field = useFieldControl()

  return {
    size: computed<string | undefined>(() => toValue(options.size) ?? formField?.size()),
    name: computed(() => field?.name() ?? toValue(options.name)),
    attrs: (own: Record<string, unknown> = {}) => (field ? field.props(own) : own),
  }
}
