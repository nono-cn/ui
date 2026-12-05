import type { Component } from 'vue'
import type { UiResolver } from '@/composables/useUi'

export interface CardUi {
  root?: UiResolver
  header?: UiResolver
  label?: UiResolver
  description?: UiResolver
  actions?: UiResolver
  body?: UiResolver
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
  header?(): unknown
  label?(): unknown
  description?(): unknown
  actions?(): unknown
  footer?(): unknown
}
