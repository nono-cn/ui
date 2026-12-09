import { propsOf } from '@/composables/useUi'
import type { TranscriptionUi } from '@/components/Transcription/types'
import { TranscriptionRoot, TranscriptionSegmentPart } from '@/components/Transcription/anatomy'

export const transcriptionUiExclude = {
  root: propsOf(TranscriptionRoot),
  segment: propsOf(TranscriptionSegmentPart),
} satisfies Record<keyof TranscriptionUi, readonly string[]>
