import {
  Pagination as PaginationRoot,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/vue/pagination'
import { propsOf } from '@/composables/useUi'
import type { PaginationUi } from '@/components/Pagination/types'
import Icon from '@/components/Icon/Icon.vue'

export const paginationUiExclude = {
  root: propsOf(PaginationRoot),
  list: propsOf(PaginationList),
  item: propsOf(PaginationItem),
  link: propsOf(PaginationLink),
  ellipsis: propsOf(PaginationEllipsis),
  ellipsisIcon: propsOf(Icon),
  first: propsOf(PaginationFirst),
  firstIcon: propsOf(Icon),
  previous: propsOf(PaginationPrevious),
  previousIcon: propsOf(Icon),
  next: propsOf(PaginationNext),
  nextIcon: propsOf(Icon),
  last: propsOf(PaginationLast),
  lastIcon: propsOf(Icon),
} satisfies Record<keyof PaginationUi, readonly string[]>
