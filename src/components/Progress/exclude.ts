import { camelize } from 'vue'
import {
  ProgressIndicator,
  ProgressLabel,
  Progress as ProgressRoot,
  ProgressTrack,
} from '@ui-sdk/vue/progress'
import { propsOf } from '@/composables/useUi'
import type { ProgressUi } from '@/components/Progress/types'

export const progressRootAttrsExclude: readonly string[] = [
  'role',
  'aria-valuemin',
  'aria-valuemax',
  'aria-valuenow',
  'data-orientation',
]

export const progressValueAttrsExclude: readonly string[] = ['aria-hidden']

const camelized = (attributes: readonly string[]) => attributes.map((name) => camelize(name))

export const progressUiExclude = {
  root: [...propsOf(ProgressRoot), ...camelized(progressRootAttrsExclude)],
  label: propsOf(ProgressLabel),
  value: camelized(progressValueAttrsExclude),
  track: propsOf(ProgressTrack),
  indicator: propsOf(ProgressIndicator),
} satisfies Record<keyof ProgressUi, readonly string[]>
