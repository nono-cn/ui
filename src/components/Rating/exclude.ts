import { Rating as RatingRoot } from '@ui-sdk/vue/rating'
import { propsOf } from '@/composables/useUi'
import type { RatingUi } from '@/components/Rating/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const ratingUiExclude = {
  root: propsOf(RatingRoot),
  item: [],
  emptyIcon: propsOfIcon,
  icon: propsOfIcon,
} satisfies Record<keyof RatingUi, readonly string[]>
