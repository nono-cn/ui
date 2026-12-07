import type { statusSizes } from '@/components/Status/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type StatusSize = (typeof statusSizes)[number]

export interface StatusUi {
  root?: UiResolver
  ping?: UiResolver
  icon?: UiResolver
}

export interface StatusProps {
  color?: string
  size?: StatusSize
  pulse?: boolean
  icon?: IconName
  ui?: StatusUi
}

export interface StatusSlots {
  default?(): unknown
}
