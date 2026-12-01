<script setup lang="ts">
import type { PaginationState } from '@ui-sdk/core/pagination'
import {
  createPaginationController,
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
import {
  computed,
  getCurrentInstance,
  h,
  mergeProps,
  useAttrs,
  type Component,
  type FunctionalComponent,
} from 'vue'
import { cn } from '@/composables/cn'
import { getColorVariables, getRadiusVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { useLocale } from '@/i18n/useLocale'
import { buttonSizes, buttonVariantNames } from '@/components/Button/constants'
import { buttonVariants } from '@/components/Button/variants'
import { paginationDefaults } from '@/components/Pagination/constants'
import { paginationUiExclude } from '@/components/Pagination/exclude'
import type {
  PaginationEmits,
  PaginationExpose,
  PaginationLinkContext,
  PaginationPageChangeDetails,
  PaginationProps,
  PaginationSlots,
  PaginationStepContext,
} from '@/components/Pagination/types'
import {
  paginationEllipsisVariants,
  paginationIconVariants,
  paginationLinkVariants,
  paginationListVariants,
} from '@/components/Pagination/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<PaginationProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
  pageCount: undefined,
  total: undefined,
  pageSize: undefined,
  siblings: undefined,
  boundaries: undefined,
  to: undefined,
  showControls: paginationDefaults.showControls,
  firstIcon: paginationDefaults.firstIcon,
  previousIcon: paginationDefaults.previousIcon,
  nextIcon: paginationDefaults.nextIcon,
  lastIcon: paginationDefaults.lastIcon,
  ellipsisIcon: paginationDefaults.ellipsisIcon,
  variant: paginationDefaults.variant,
  activeVariant: paginationDefaults.activeVariant,
  color: paginationDefaults.color,
  activeColor: paginationDefaults.activeColor,
  size: paginationDefaults.size,
  radius: paginationDefaults.radius,
})

const emit = defineEmits<PaginationEmits>()
const slots = defineSlots<PaginationSlots>()
const attrs = useAttrs()
const controller = createPaginationController()
const { t } = useLocale()

type Step = 'first' | 'previous' | 'next' | 'last'

const startSteps: Step[] = ['first', 'previous']
const endSteps: Step[] = ['next', 'last']

const stepParts = {
  first: PaginationFirst,
  previous: PaginationPrevious,
  next: PaginationNext,
  last: PaginationLast,
} satisfies Record<Step, Component>

const stepLabels = {
  first: 'firstPage',
  previous: 'previousPage',
  next: 'nextPage',
  last: 'lastPage',
} as const satisfies Record<Step, string>

const RouterLink = getCurrentInstance()?.appContext.components.RouterLink as Component | undefined

interface RouterLinkScope {
  href: string
  navigate: (event: MouseEvent) => unknown
}

interface RenderScope {
  props: Record<string, unknown>
  children: FunctionalComponent
}

const RouterAnchor: FunctionalComponent<RenderScope> = ({ props: anchor, children }) => {
  const href = anchor.href
  if (!RouterLink || typeof href !== 'string' || /^([a-z][\w+.-]*:|\/\/)/i.test(href)) {
    return h('a', anchor, h(children))
  }
  return h(
    RouterLink,
    { to: href, custom: true },
    {
      default: (link: RouterLinkScope) =>
        h('a', mergeProps(anchor, { href: link.href, onClick: link.navigate }), h(children)),
    },
  )
}
RouterAnchor.props = ['props', 'children']
RouterAnchor.inheritAttrs = false

const routed = computed(() => Boolean(RouterLink && props.to))

const size = computed(() => oneOf(props.size, buttonSizes, paginationDefaults.size))
const variant = computed(() => oneOf(props.variant, buttonVariantNames, paginationDefaults.variant))
const activeVariant = computed(() =>
  oneOf(props.activeVariant, buttonVariantNames, paginationDefaults.activeVariant),
)
const radius = computed(() => getRadiusVariables(props.radius, 'button', paginationDefaults.radius))

const rootProps = computed(() => ({
  ...useUi({
    base: [{ 'aria-label': t('pagination') }, attrs],
    ui: props.ui?.root?.(),
    exclude: paginationUiExclude.root,
  }),
  modelValue: props.modelValue,
  defaultPage: props.defaultValue,
  'onUpdate:modelValue': (page: number) => emit('update:modelValue', page),
  onPageChange: (page: number, details: PaginationPageChangeDetails) =>
    emit('pageChange', page, details),
  pageCount: props.pageCount,
  total: props.total,
  pageSize: props.pageSize,
  siblings: props.siblings,
  boundaries: props.boundaries,
  getHref: props.to,
  controller,
}))

const listProps = computed(() =>
  useUi({
    base: { class: paginationListVariants() },
    ui: props.ui?.list?.(),
    exclude: paginationUiExclude.list,
  }),
)

const itemProps = computed(() =>
  useUi({ base: {}, ui: props.ui?.item?.(), exclude: paginationUiExclude.item }),
)

const ellipsisProps = computed(() =>
  useUi({
    base: { class: paginationEllipsisVariants({ size: size.value }) },
    ui: props.ui?.ellipsis?.(),
    exclude: paginationUiExclude.ellipsis,
  }),
)

const ellipsisIconProps = computed(() => ({
  ...useUi({
    base: { class: paginationIconVariants({ size: size.value }) },
    ui: props.ui?.ellipsisIcon?.(),
    exclude: paginationUiExclude.ellipsisIcon,
  }),
  name: props.ellipsisIcon,
}))

function linkProps(page: number, state: PaginationState) {
  const context: PaginationLinkContext = { page, current: page === state.page }

  return {
    ...useUi({
      base: {
        class: cn(
          buttonVariants({
            size: size.value,
            variant: context.current ? activeVariant.value : variant.value,
          }),
          paginationLinkVariants({ size: size.value }),
        ),
        style: [
          context.current
            ? getColorVariables(props.activeColor, 'button', paginationDefaults.activeColor)
            : getColorVariables(props.color, 'button', paginationDefaults.color),
          radius.value,
        ],
      },
      ui: props.ui?.link?.(context),
      exclude: paginationUiExclude.link,
    }),
    page,
  }
}

function stepContext(step: Step, { page, pageCount }: PaginationState): PaginationStepContext {
  const atStart = page <= 1
  const atEnd = page >= pageCount
  const contexts: Record<Step, PaginationStepContext> = {
    first: { page: 1, disabled: atStart },
    previous: { page: Math.max(1, page - 1), disabled: atStart },
    next: { page: Math.min(pageCount, page + 1), disabled: atEnd },
    last: { page: pageCount, disabled: atEnd },
  }
  return contexts[step]
}

function stepProps(step: Step, state: PaginationState) {
  return useUi({
    base: {
      class: buttonVariants({ size: size.value, variant: variant.value, square: !slots[step] }),
      style: [getColorVariables(props.color, 'button', paginationDefaults.color), radius.value],
      'aria-label': t(stepLabels[step]),
    },
    ui: props.ui?.[step]?.(stepContext(step, state)),
    exclude: paginationUiExclude[step],
  })
}

function stepIconProps(step: Step) {
  return {
    ...useUi({
      base: { class: paginationIconVariants({ size: size.value, step: true }) },
      ui: props.ui?.[`${step}Icon`]?.(),
      exclude: paginationUiExclude[`${step}Icon`],
    }),
    name: props[`${step}Icon`],
  }
}

defineExpose<PaginationExpose>({
  getPage: () => controller.getPage(),
  getPageCount: () => controller.getPageCount(),
  setPage: (page, options) => controller.setPage(page, options),
  next: (options) => controller.next(options),
  previous: (options) => controller.previous(options),
  first: (options) => controller.first(options),
  last: (options) => controller.last(options),
})
</script>

<template>
  <PaginationRoot data-ui="pagination-root" v-bind="rootProps">
    <PaginationList v-slot="{ state }" data-ui="pagination-list" v-bind="listProps">
      <template v-if="showControls">
        <PaginationItem
          v-for="step in startSteps"
          :key="step"
          data-ui="pagination-item"
          v-bind="itemProps"
        >
          <component
            :is="stepParts[step]"
            :data-ui="`pagination-${step}`"
            v-bind="stepProps(step, state)"
          >
            <template #default="{ state: stepState }">
              <slot :name="step" v-bind="stepState as PaginationStepContext">
                <Icon :data-ui="`pagination-${step}-icon`" v-bind="stepIconProps(step)" />
              </slot>
            </template>
            <template v-if="routed" #render="scope">
              <RouterAnchor v-bind="scope as RenderScope" />
            </template>
          </component>
        </PaginationItem>
      </template>
      <PaginationItem
        v-for="entry in state.items"
        :key="entry"
        data-ui="pagination-item"
        v-bind="itemProps"
      >
        <PaginationLink
          v-if="typeof entry === 'number'"
          data-ui="pagination-link"
          v-bind="linkProps(entry, state)"
        >
          <template #default="{ state: link }">
            <slot name="item" v-bind="link">{{ link.page }}</slot>
          </template>
          <template v-if="routed" #render="scope">
            <RouterAnchor v-bind="scope" />
          </template>
        </PaginationLink>
        <PaginationEllipsis v-else data-ui="pagination-ellipsis" v-bind="ellipsisProps">
          <slot name="ellipsis">
            <Icon data-ui="pagination-ellipsis-icon" v-bind="ellipsisIconProps" />
          </slot>
        </PaginationEllipsis>
      </PaginationItem>
      <template v-if="showControls">
        <PaginationItem
          v-for="step in endSteps"
          :key="step"
          data-ui="pagination-item"
          v-bind="itemProps"
        >
          <component
            :is="stepParts[step]"
            :data-ui="`pagination-${step}`"
            v-bind="stepProps(step, state)"
          >
            <template #default="{ state: stepState }">
              <slot :name="step" v-bind="stepState as PaginationStepContext">
                <Icon :data-ui="`pagination-${step}-icon`" v-bind="stepIconProps(step)" />
              </slot>
            </template>
            <template v-if="routed" #render="scope">
              <RouterAnchor v-bind="scope as RenderScope" />
            </template>
          </component>
        </PaginationItem>
      </template>
    </PaginationList>
  </PaginationRoot>
</template>
