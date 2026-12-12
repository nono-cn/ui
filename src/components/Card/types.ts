import type { Component } from 'vue'
import type { UiResolver } from '@/composables/useUi'

export interface CardUi {
  root?: UiResolver
  media?: UiResolver
  header?: UiResolver
  label?: UiResolver
  description?: UiResolver
  content?: UiResolver
  footer?: UiResolver
}

export interface CardProps {
  label?: string
  description?: string
  as?: string | Component
  ui?: CardUi
}

export interface CardSlots {
  default?(): unknown
  media?(): unknown
  header?(): unknown
  label?(): unknown
  description?(): unknown
  footer?(): unknown
}
