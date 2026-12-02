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
import { computed, useAttrs } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { useLocale } from '@/i18n/useLocale'
import { buttonSizes, buttonVariantNames } from '@/components/Button/constants'
import { paginationDefaults } from '@/components/Pagination/constants'
import { paginationUiExclude } from '@/components/Pagination/exclude'
import type {
  PaginationEmits,
  PaginationExpose,
  PaginationLinkContext,
  PaginationPageChangeDetails,
  PaginationProps,
  PaginationSlots,
  PaginationControlContext,
} from '@/components/Pagination/types'
import {
  paginationEllipsisVariants,
  paginationIconVariants,
  paginationLinkVariants,
  paginationListVariants,
} from '@/components/Pagination/variants'
import AsChild from '@/components/AsChild/AsChild'
import Button from '@/components/Button/Button.vue'
import Icon from '@/components/Icon/Icon.vue'
import Link from '@/components/Link/Link.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<PaginationProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
  pageCount: undefined,
  total: undefined,
  pageSize: paginationDefaults.pageSize,
  siblings: paginationDefaults.siblings,
  boundaries: paginationDefaults.boundaries,
  to: undefined,
  showControls: paginationDefaults.showControls,
  first: undefined,
  previous: undefined,
  next: undefined,
  last: undefined,
  ellipsisIcon: paginationDefaults.ellipsisIcon,
  variant: paginationDefaults.variant,
  activeVariant: paginationDefaults.activeVariant,
  color: paginationDefaults.color,
  activeColor: paginationDefaults.activeColor,
  size: paginationDefaults.size,
  radius: paginationDefaults.radius,
})

const emit = defineEmits<PaginationEmits>()
defineSlots<PaginationSlots>()
const attrs = useAttrs()
const controller = createPaginationController()
const { t } = useLocale()

const size = computed(() => oneOf(props.size, buttonSizes, paginationDefaults.size))
const variant = computed(() => oneOf(props.variant, buttonVariantNames, paginationDefaults.variant))
const activeVariant = computed(() =>
  oneOf(props.activeVariant, buttonVariantNames, paginationDefaults.activeVariant),
)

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

function pageContext(page: number, state: PaginationState): PaginationLinkContext {
  return { page, current: page === state.page }
}

function pageProps(page: number, state: PaginationState) {
  return useUi({
    base: {},
    ui: props.ui?.link?.(pageContext(page, state)),
    exclude: paginationUiExclude.link,
  })
}

function pageControlProps(page: number, state: PaginationState) {
  const { current } = pageContext(page, state)

  return {
    class: paginationLinkVariants({ size: size.value }),
    variant: current ? activeVariant.value : variant.value,
    color: current ? props.activeColor : props.color,
    size: size.value,
    radius: props.radius,
    label: String(page),
  }
}

const Control = computed(() => (props.to ? Link : Button))

const controlProps = computed(() => ({
  variant: variant.value,
  color: props.color,
  size: size.value,
  radius: props.radius,
}))

function controlContext({ page, disabled }: PaginationControlContext): PaginationControlContext {
  return { page, disabled }
}

const firstProps = computed(() =>
  useUi({
    base: { 'aria-label': t('firstPage') },
    ui: props.ui?.first?.(),
    exclude: paginationUiExclude.first,
  }),
)

const firstControlProps = computed(() => ({
  ...controlProps.value,
  icon: paginationDefaults.firstIcon,
  ...props.first,
}))

const previousProps = computed(() =>
  useUi({
    base: { 'aria-label': t('previousPage') },
    ui: props.ui?.previous?.(),
    exclude: paginationUiExclude.previous,
  }),
)

const previousControlProps = computed(() => ({
  ...controlProps.value,
  icon: paginationDefaults.previousIcon,
  ...props.previous,
}))

const nextProps = computed(() =>
  useUi({
    base: { 'aria-label': t('nextPage') },
    ui: props.ui?.next?.(),
    exclude: paginationUiExclude.next,
  }),
)

const nextControlProps = computed(() => ({
  ...controlProps.value,
  icon: paginationDefaults.nextIcon,
  ...props.next,
}))

const lastProps = computed(() =>
  useUi({
    base: { 'aria-label': t('lastPage') },
    ui: props.ui?.last?.(),
    exclude: paginationUiExclude.last,
  }),
)

const lastControlProps = computed(() => ({
  ...controlProps.value,
  icon: paginationDefaults.lastIcon,
  ...props.last,
}))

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
        <PaginationItem data-ui="pagination-item" v-bind="itemProps">
          <PaginationFirst data-ui="pagination-first" v-bind="firstProps">
            <template #render="{ props: partAttrs, state: firstState }">
              <AsChild v-bind="partAttrs">
                <slot name="first" v-bind="controlContext(firstState)">
                  <component :is="Control" v-bind="firstControlProps" />
                </slot>
              </AsChild>
            </template>
          </PaginationFirst>
        </PaginationItem>

        <PaginationItem data-ui="pagination-item" v-bind="itemProps">
          <PaginationPrevious data-ui="pagination-previous" v-bind="previousProps">
            <template #render="{ props: partAttrs, state: previousState }">
              <AsChild v-bind="partAttrs">
                <slot name="previous" v-bind="controlContext(previousState)">
                  <component :is="Control" v-bind="previousControlProps" />
                </slot>
              </AsChild>
            </template>
          </PaginationPrevious>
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
          :page="entry"
          data-ui="pagination-link"
          v-bind="pageProps(entry, state)"
        >
          <template #render="{ props: partAttrs }">
            <AsChild v-bind="partAttrs">
              <slot name="item" v-bind="pageContext(entry, state)">
                <component :is="Control" v-bind="pageControlProps(entry, state)" />
              </slot>
            </AsChild>
          </template>
        </PaginationLink>

        <PaginationEllipsis v-else data-ui="pagination-ellipsis" v-bind="ellipsisProps">
          <slot name="ellipsis">
            <Icon data-ui="pagination-ellipsis-icon" v-bind="ellipsisIconProps" />
          </slot>
        </PaginationEllipsis>
      </PaginationItem>

      <template v-if="showControls">
        <PaginationItem data-ui="pagination-item" v-bind="itemProps">
          <PaginationNext data-ui="pagination-next" v-bind="nextProps">
            <template #render="{ props: partAttrs, state: nextState }">
              <AsChild v-bind="partAttrs">
                <slot name="next" v-bind="controlContext(nextState)">
                  <component :is="Control" v-bind="nextControlProps" />
                </slot>
              </AsChild>
            </template>
          </PaginationNext>
        </PaginationItem>

        <PaginationItem data-ui="pagination-item" v-bind="itemProps">
          <PaginationLast data-ui="pagination-last" v-bind="lastProps">
            <template #render="{ props: partAttrs, state: lastState }">
              <AsChild v-bind="partAttrs">
                <slot name="last" v-bind="controlContext(lastState)">
                  <component :is="Control" v-bind="lastControlProps" />
                </slot>
              </AsChild>
            </template>
          </PaginationLast>
        </PaginationItem>
      </template>
    </PaginationList>
  </PaginationRoot>
</template>
