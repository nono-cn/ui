import type { ChangeDetails } from '@ui-sdk/core'
import type { PaginationController, PaginationPageChangeReason } from '@ui-sdk/core/pagination'
import type { ButtonProps, ButtonSize, ButtonVariant } from '@/components/Button/types'
import type { LinkProps } from '@/components/Link/types'
import type { Radius } from '@/composables/useTheme'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type PaginationPageChangeDetails = ChangeDetails<PaginationPageChangeReason>

export interface PaginationLinkContext {
  page: number
  current: boolean
}

export interface PaginationControlContext {
  page: number
  disabled: boolean
}

export type PaginationControlProps = Omit<ButtonProps, 'onClick'> | Omit<LinkProps, 'to' | 'href'>

export interface PaginationUi {
  root?: UiResolver
  list?: UiResolver
  item?: UiResolver
  link?: UiResolver<PaginationLinkContext>
  ellipsis?: UiResolver
  ellipsisIcon?: UiResolver
  first?: UiResolver
  previous?: UiResolver
  next?: UiResolver
  last?: UiResolver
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
  first?: PaginationControlProps
  previous?: PaginationControlProps
  next?: PaginationControlProps
  last?: PaginationControlProps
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
  first?(props: PaginationControlContext): unknown
  previous?(props: PaginationControlContext): unknown
  next?(props: PaginationControlContext): unknown
  last?(props: PaginationControlContext): unknown
}

export type PaginationExpose = Pick<
  PaginationController,
  'getPage' | 'getPageCount' | 'setPage' | 'next' | 'previous' | 'first' | 'last'
>
