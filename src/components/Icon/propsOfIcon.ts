import { propsOf } from '@/composables/useUi'
import { iconUiExclude } from '@/components/Icon/exclude'
import Icon from '@/components/Icon/Icon.vue'

export const propsOfIcon = [...propsOf(Icon), ...iconUiExclude.root]
