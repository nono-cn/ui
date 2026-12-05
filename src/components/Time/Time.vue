<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { useUi } from '@/composables/useUi'
import { TimeRoot } from '@/components/Time/anatomy'
import { timeUiExclude } from '@/components/Time/exclude'
import type { TimeProps, TimeSlots } from '@/components/Time/types'
import { toLocaleTag, useLocale } from '@/i18n/useLocale'

defineOptions({ inheritAttrs: false })

const props = defineProps<TimeProps>()

defineSlots<TimeSlots>()
const attrs = useAttrs()
const { tag } = useLocale()

const rootProps = computed(() => {
  const { locale, ...formatOptions } = props.options ?? {}
  return {
    ...useUi({ base: attrs, ui: props.ui?.root?.(), exclude: timeUiExclude.root }),
    datetime: props.datetime,
    locale: toLocaleTag(locale) ?? tag.value,
    formatOptions,
  }
})
</script>

<template>
  <TimeRoot v-slot="{ state }" data-ui="time-root" v-bind="rootProps">
    <slot :formatted="state.formatted">{{ state.formatted }}</slot>
  </TimeRoot>
</template>
