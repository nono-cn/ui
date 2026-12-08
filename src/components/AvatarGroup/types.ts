import type { avatarGroupSizes } from '@/components/AvatarGroup/constants'
import type { AvatarVariant } from '@/components/Avatar/types'
import type { UiResolver } from '@/composables/useUi'

export type AvatarGroupSize = (typeof avatarGroupSizes)[number]

export interface AvatarGroupOverflowContext {
  count: number
}

export interface AvatarGroupUi {
  root?: UiResolver
  overflow?: UiResolver<AvatarGroupOverflowContext>
}

export interface AvatarGroupProps {
  max?: number
  variant?: AvatarVariant
  color?: string
  size?: AvatarGroupSize
  ui?: AvatarGroupUi
}

export interface AvatarGroupSlots {
  default?(): unknown
  overflow?(props: AvatarGroupOverflowContext): unknown
}
