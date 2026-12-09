<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { useUi } from '@/composables/useUi'
import { TranscriptionRoot, TranscriptionSegmentPart } from '@/components/Transcription/anatomy'
import { transcriptionDefaults } from '@/components/Transcription/constants'
import { transcriptionUiExclude } from '@/components/Transcription/exclude'
import type {
  TranscriptionEmits,
  TranscriptionProps,
  TranscriptionSegmentContext,
  TranscriptionSlots,
} from '@/components/Transcription/types'
import {
  transcriptionSegmentVariants,
  transcriptionVariants,
} from '@/components/Transcription/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<TranscriptionProps>(), {
  currentTime: undefined,
  defaultCurrentTime: transcriptionDefaults.defaultCurrentTime,
  seekable: transcriptionDefaults.seekable,
})

const emit = defineEmits<TranscriptionEmits>()
defineSlots<TranscriptionSlots>()
const attrs = useAttrs()

const rootProps = computed(() => ({
  ...useUi({
    base: [{ class: transcriptionVariants() }, attrs],
    ui: props.ui?.root?.(),
    exclude: transcriptionUiExclude.root,
  }),
  segments: props.segments,
  currentTime: props.currentTime,
  defaultCurrentTime: props.defaultCurrentTime,
  seekable: props.seekable,
  onSeek: (seconds: number) => emit('seek', seconds),
}))

function segmentProps(context: TranscriptionSegmentContext) {
  return {
    ...useUi({
      base: { class: transcriptionSegmentVariants({ seekable: props.seekable }) },
      ui: props.ui?.segment?.(context),
      exclude: transcriptionUiExclude.segment,
    }),
    value: String(context.index),
  }
}
</script>

<template>
  <TranscriptionRoot data-ui="transcription-root" v-bind="rootProps">
    <template #default="{ state }">
      <template v-for="context in state.segments" :key="context.index">
        <TranscriptionSegmentPart data-ui="transcription-segment" v-bind="segmentProps(context)">
          <slot name="segment" v-bind="context">{{ context.segment.text }}</slot>
        </TranscriptionSegmentPart>
        {{ ' ' }}
      </template>
    </template>
  </TranscriptionRoot>
</template>
