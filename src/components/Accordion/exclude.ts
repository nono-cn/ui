import {
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Accordion as AccordionRoot,
  AccordionTrigger,
} from '@ui-sdk/vue/accordion'
import { propsOf } from '@/composables/useUi'
import type { AccordionUi } from '@/components/Accordion/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const accordionUiExclude = {
  root: propsOf(AccordionRoot),
  item: propsOf(AccordionItem),
  header: propsOf(AccordionHeader),
  trigger: propsOf(AccordionTrigger),
  leadingIcon: propsOfIcon,
  label: [],
  trailingIcon: propsOfIcon,
  indicatorIcon: propsOfIcon,
  panel: propsOf(AccordionPanel),
  body: [],
} satisfies Record<keyof AccordionUi, readonly string[]>
