<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { useDates } from '@/composables/useDates'
import { useUi } from '@/composables/useUi'
import { TimeRoot } from '@/components/Time/anatomy'
import { timeUiExclude } from '@/components/Time/exclude'
import type { TimeProps, TimeSlots } from '@/components/Time/types'

defineOptions({ inheritAttrs: false })

const props = defineProps<TimeProps>()

defineSlots<TimeSlots>()
const attrs = useAttrs()
const { toDate, format } = useDates()

const rootProps = computed(() => ({
  ...useUi({ base: attrs, ui: props.ui?.root?.(), exclude: timeUiExclude.root }),
  iso: toDate(props.datetime)?.toISOString(),
  formatted: format(props.datetime, props.options),
}))
</script>

<template>
  <TimeRoot v-slot="{ state }" data-ui="time-root" v-bind="rootProps">
    <slot :formatted="state.formatted">{{ state.formatted }}</slot>
  </TimeRoot>
</template>
