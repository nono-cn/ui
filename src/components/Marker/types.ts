import type { Component } from 'vue'
import type { markerVariantNames } from '@/components/Marker/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type MarkerVariant = (typeof markerVariantNames)[number]

export interface MarkerUi {
  root?: UiResolver
  leading?: UiResolver
  icon?: UiResolver
  loadingIcon?: UiResolver
  label?: UiResolver
}

export interface MarkerProps {
  label?: string
  icon?: IconName
  variant?: MarkerVariant
  loading?: boolean
  loadingIcon?: IconName
  as?: string | Component
  ui?: MarkerUi
}

export interface MarkerSlots {
  label?(): unknown
  icon?(): unknown
  loading?(): unknown
}
