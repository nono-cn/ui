import type { transcriptionSegmentStates } from '@/components/Transcription/constants'
import type { UiResolver } from '@/composables/useUi'

export interface TranscriptionSegment {
  text: string
  startSecond: number
  endSecond: number
}

export type TranscriptionSegmentState = (typeof transcriptionSegmentStates)[number]

export interface TranscriptionSegmentContext {
  segment: TranscriptionSegment
  index: number
  state: TranscriptionSegmentState
}

export interface TranscriptionUi {
  root?: UiResolver
  segment?: UiResolver<TranscriptionSegmentContext>
}

export interface TranscriptionProps {
  segments: TranscriptionSegment[]
  currentTime?: number
  defaultCurrentTime?: number
  seekable?: boolean
  ui?: TranscriptionUi
}

export interface TranscriptionEmits {
  seek: [seconds: number]
}

export interface TranscriptionSlots {
  segment?(props: TranscriptionSegmentContext): unknown
}
