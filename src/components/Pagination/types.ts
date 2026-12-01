import type { ChangeDetails } from '@ui-sdk/core'
import type { PaginationController, PaginationPageChangeReason } from '@ui-sdk/core/pagination'
import type { ButtonSize, ButtonVariant } from '@/components/Button/types'
import type { Radius } from '@/composables/useTheme'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type PaginationPageChangeDetails = ChangeDetails<PaginationPageChangeReason>

export interface PaginationLinkContext {
  page: number
  current: boolean
}

export interface PaginationStepContext {
  page: number
  disabled: boolean
}

export interface PaginationUi {
  root?: UiResolver
  list?: UiResolver
  item?: UiResolver
  link?: UiResolver<PaginationLinkContext>
  ellipsis?: UiResolver
  ellipsisIcon?: UiResolver
  first?: UiResolver<PaginationStepContext>
  firstIcon?: UiResolver
  previous?: UiResolver<PaginationStepContext>
  previousIcon?: UiResolver
  next?: UiResolver<PaginationStepContext>
  nextIcon?: UiResolver
  last?: UiResolver<PaginationStepContext>
  lastIcon?: UiResolver
}

export interface PaginationProps {
  modelValue?: number
  defaultValue?: number
  pageCount?: number
  total?: number
  pageSize?: number
  siblings?: number
  boundaries?: number
  to?: (page: number) => string
  showControls?: boolean
  firstIcon?: IconName
  previousIcon?: IconName
  nextIcon?: IconName
  lastIcon?: IconName
  ellipsisIcon?: IconName
  variant?: ButtonVariant
  activeVariant?: ButtonVariant
  color?: string
  activeColor?: string
  size?: ButtonSize
  radius?: Radius
  ui?: PaginationUi
}

export interface PaginationEmits {
  'update:modelValue': [page: number]
  pageChange: [page: number, details: PaginationPageChangeDetails]
}

export interface PaginationSlots {
  item?(props: PaginationLinkContext): unknown
  ellipsis?(): unknown
  first?(props: PaginationStepContext): unknown
  previous?(props: PaginationStepContext): unknown
  next?(props: PaginationStepContext): unknown
  last?(props: PaginationStepContext): unknown
}

export type PaginationExpose = Pick<
  PaginationController,
  'getPage' | 'getPageCount' | 'setPage' | 'next' | 'previous' | 'first' | 'last'
>
