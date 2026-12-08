import type { Component } from 'vue'
import type { itemSizes, itemVariantNames } from '@/components/Item/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type ItemSize = (typeof itemSizes)[number]

export type ItemVariant = (typeof itemVariantNames)[number]

export interface ItemUi {
  root?: UiResolver
  media?: UiResolver
  icon?: UiResolver
  content?: UiResolver
  label?: UiResolver
  description?: UiResolver
  actions?: UiResolver
}

export interface ItemProps {
  label?: string
  description?: string
  icon?: IconName
  variant?: ItemVariant
  size?: ItemSize
  as?: string | Component
  asChild?: boolean
  ui?: ItemUi
}

export interface ItemSlots {
  default?(): unknown
  media?(): unknown
  label?(): unknown
  description?(): unknown
  actions?(): unknown
}
