import type { badgeSizes, badgeVariantNames } from '@/components/Badge/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type BadgeSize = (typeof badgeSizes)[number]

export type BadgeVariant = (typeof badgeVariantNames)[number]

export interface BadgeUi {
  root?: UiResolver
  leading?: UiResolver
  icon?: UiResolver
  label?: UiResolver
  trailing?: UiResolver
  trailingIcon?: UiResolver
}

export interface BadgeProps {
  label?: string | number
  variant?: BadgeVariant
  color?: string
  size?: BadgeSize
  icon?: IconName
  trailingIcon?: IconName
  ui?: BadgeUi
}

export interface BadgeSlots {
  default?(): unknown
  leading?(): unknown
  trailing?(): unknown
}
