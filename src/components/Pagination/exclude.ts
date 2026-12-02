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
import Button from '@/components/Button/Button.vue'
import Icon from '@/components/Icon/Icon.vue'
import Link from '@/components/Link/Link.vue'

const stepControlProps = [...new Set([...propsOf(Button), ...propsOf(Link)])]

export const paginationUiExclude = {
  root: propsOf(PaginationRoot),
  list: propsOf(PaginationList),
  item: propsOf(PaginationItem),
  link: propsOf(PaginationLink),
  ellipsis: propsOf(PaginationEllipsis),
  ellipsisIcon: propsOf(Icon),
  first: [...propsOf(PaginationFirst), ...stepControlProps],
  previous: [...propsOf(PaginationPrevious), ...stepControlProps],
  next: [...propsOf(PaginationNext), ...stepControlProps],
  last: [...propsOf(PaginationLast), ...stepControlProps],
} satisfies Record<keyof PaginationUi, readonly string[]>
