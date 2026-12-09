import { createRovingFocus, definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'
import { transcriptionDefaults } from '@/components/Transcription/constants'
import type {
  TranscriptionSegment,
  TranscriptionSegmentContext,
  TranscriptionSegmentState,
} from '@/components/Transcription/types'

export type TranscriptionOptions = {
  segments?: TranscriptionSegment[]
  currentTime?: number
  defaultCurrentTime?: number
  seekable?: boolean
  onSeek?: (seconds: number) => void
} & PrimitiveOptions

function segmentState(segment: TranscriptionSegment, time: number): TranscriptionSegmentState {
  if (time < segment.startSecond) return 'future'
  return time < segment.endSecond ? 'active' : 'past'
}

function finite(value: number | undefined) {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function hasText(segment: TranscriptionSegment) {
  return segment.text.trim() !== ''
}

function stopIndex(segments: TranscriptionSegment[], time: number) {
  let stop = segments.findIndex(hasText)
  segments.forEach((segment, index) => {
    if (hasText(segment) && segment.startSecond <= time && segmentState(segment, time) !== 'future')
      stop = index
  })
  const active = segments.findIndex(
    (segment) => hasText(segment) && segmentState(segment, time) === 'active',
  )
  return active === -1 ? stop : active
}

function scrollIntoBox(el: HTMLElement) {
  const box = el.closest<HTMLElement>('[data-slot="transcription"]')
  if (!box || box.scrollHeight <= box.clientHeight) return

  const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop
  const visible = top >= box.scrollTop && top + el.offsetHeight <= box.scrollTop + box.clientHeight
  if (visible) return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  box.scrollTo({ top: top - box.clientHeight / 3, behavior: reduce ? 'auto' : 'smooth' })
}

export const transcription = definePrimitive({
  name: 'transcription',
  options: {
    segments: 'value',
    currentTime: 'number',
    defaultCurrentTime: 'number',
    seekable: 'boolean',
    onSeek: 'callback',
  },
  state: (options: TranscriptionOptions) => ({
    segments: options.segments ?? [],
    currentTime:
      finite(options.currentTime) ??
      finite(options.defaultCurrentTime) ??
      transcriptionDefaults.defaultCurrentTime,
    seekable: Boolean(options.seekable),
    focused: null as string | null,
  }),
  sync: (options) => ({
    segments: options.segments ?? [],
    seekable: Boolean(options.seekable),
    ...(finite(options.currentTime) === undefined
      ? {}
      : { currentTime: finite(options.currentTime)! }),
  }),
  api: (context) => {
    const roving = createRovingFocus(context, {
      slot: 'segment',
      key: 'focused',
      remember: false,
      orientation: () => 'horizontal',
      focusable: () => context.store.get().seekable,
      preferred: (item) => {
        const { segments, currentTime } = context.store.get()
        return Number(item.key) === stopIndex(segments, currentTime)
      },
      claims: (state, item) => Number(item.key) === stopIndex(state.segments, state.currentTime),
    })

    function seek(index: number) {
      const segment = context.store.get().segments[index]
      const { onSeek, seekable, currentTime } = context.options()
      if (!segment || !seekable) return

      onSeek?.(segment.startSecond)
      if (finite(currentTime) === undefined) context.store.set({ currentTime: segment.startSecond })
    }

    return {
      roving,
      seek,
      keydown(event: KeyboardEvent, el: HTMLElement, index: number) {
        if (roving.keydown(event, el)) return
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        seek(index)
      },
    }
  },
  slots: (slot) => ({
    root: slot({
      state: (state) => ({
        segments: state.segments.flatMap((segment, index): TranscriptionSegmentContext[] =>
          hasText(segment)
            ? [{ segment, index, state: segmentState(segment, state.currentTime) }]
            : [],
        ),
      }),
    }),
    segment: slot<{ value: string }>({
      props: { value: 'string' },
      role: (state) => (state.seekable ? 'button' : 'none'),
      roles: ['button', 'none'],
      focus: 'roving',
      press: ({ api, key }) => api.seek(Number(key)),
      keys: ['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Enter', ' '],
      on: {
        keydown: (event, { el, api, key }) => {
          if (el && api.roving) api.keydown(event, el, Number(key))
        },
      },
      attrs: (state, part) => {
        const segment = state.segments[Number(part.key)]
        const current = segment ? segmentState(segment, state.currentTime) : 'future'
        return {
          'data-index': part.key,
          'data-state': current,
          'aria-current': state.seekable && current === 'active' ? 'true' : undefined,
          tabindex: state.seekable ? part.api.roving.tabIndex(state, part) : undefined,
        }
      },
      bind: (el, part) => {
        const unbind = part.api.roving.bind(el, part)
        const isActive = () => {
          const { segments, currentTime } = part.store.get()
          const segment = segments[Number(part.key)]
          return segment ? segmentState(segment, currentTime) === 'active' : false
        }
        let active = isActive()
        const stop = part.store.subscribe(() => {
          const next = isActive()
          if (next && !active) {
            if (!el.parentElement?.contains(document.activeElement)) {
              part.store.set({ focused: part.key })
            }
            scrollIntoBox(el)
          }
          active = next
        })
        return () => {
          stop()
          unbind()
        }
      },
    }),
  }),
})

const parts = createParts(transcription, {
  root: 'div',
  segment: 'span',
})

const TranscriptionRoot = parts.Root
const TranscriptionSegmentPart = parts.Segment

export { TranscriptionRoot, TranscriptionSegmentPart }
