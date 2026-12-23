import type { Component } from 'vue'
import type { ChangeDetails } from '@ui-sdk/core'
import type { AvatarLoadingStatus, AvatarLoadingStatusChangeReason } from '@ui-sdk/vue/avatar'
import type { avatarSizes, avatarVariantNames } from '@/components/Avatar/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type AvatarSize = (typeof avatarSizes)[number]

export type AvatarVariant = (typeof avatarVariantNames)[number]

export type { AvatarLoadingStatus, AvatarLoadingStatusChangeReason }

export type AvatarLoadingStatusChangeDetails = ChangeDetails<AvatarLoadingStatusChangeReason>

export interface AvatarUi {
  root?: UiResolver
  image?: UiResolver
  fallback?: UiResolver
  text?: UiResolver
  icon?: UiResolver
}

export interface AvatarProps {
  image?: string
  text?: string
  icon?: IconName
  variant?: AvatarVariant
  color?: string
  size?: AvatarSize
  delay?: number
  as?: string | Component
  ui?: AvatarUi
}

export interface AvatarEmits {
  loadingStatusChange: [status: AvatarLoadingStatus, details: AvatarLoadingStatusChangeDetails]
}

export interface AvatarSlots {
  default?(): unknown
}
