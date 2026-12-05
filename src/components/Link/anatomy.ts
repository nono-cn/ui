import { definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts, type PartSlots } from '@ui-sdk/vue/primitive'
import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  type Component,
  type PropType,
  type Slots,
} from 'vue'

export type LinkTo = string | Record<string, unknown>

export type LinkOptions = {
  href?: string
  active?: boolean
  disabled?: boolean
  onNavigate?: (event: MouseEvent) => void
} & PrimitiveOptions

export const link = definePrimitive({
  name: 'link',
  options: {
    href: 'string',
    active: 'boolean',
    disabled: 'boolean',
    onNavigate: 'callback',
  },
  state: (options: LinkOptions) => ({
    href: options.href,
    active: options.active ?? false,
    disabled: options.disabled ?? false,
  }),
  sync: (options) => ({
    href: options.href,
    active: options.active ?? false,
    disabled: options.disabled ?? false,
  }),
  api(context) {
    return {
      navigate(event: MouseEvent) {
        if (context.store.get().disabled) event.preventDefault()
        else context.options().onNavigate?.(event)
      },
    }
  },
  slots: (slot) => ({
    root: slot({
      state: (state) => ({ active: state.active, disabled: state.disabled }),
      attrs: (state) => ({
        ...(state.href === undefined ? {} : { href: state.href }),
        ...(state.active ? { 'data-active': '' } : {}),
        ...(state.disabled ? { 'aria-disabled': 'true', tabindex: '-1', 'data-disabled': '' } : {}),
      }),
      on: { click: (event, { api }) => api.navigate(event) },
    }),
  }),
})

const parts = createParts(link, {
  root: 'a',
})

interface RouterLinkScope {
  href?: string
  navigate?: (event: MouseEvent) => unknown
  isActive?: boolean
  isExactActive?: boolean
}

const externalUrl = /^([a-z][\w+.-]*:|\/\/)/i

const LinkRoot = defineComponent({
  name: 'LinkRoot',
  inheritAttrs: false,
  props: {
    to: { type: [String, Object] as PropType<LinkTo>, default: undefined },
    href: { type: String, default: undefined },
    external: { type: Boolean, default: undefined },
    replace: Boolean,
    exact: Boolean,
    disabled: Boolean,
  },
  slots: Object as PartSlots<typeof link, 'root'>,
  setup(props, { attrs, slots }) {
    const RouterLink = getCurrentInstance()?.appContext.components.RouterLink as
      Component | undefined

    const external = computed(
      () => props.external ?? (typeof props.to === 'string' && externalUrl.test(props.to)),
    )
    const routed = computed(
      () => Boolean(RouterLink) && props.to !== undefined && !props.href && !external.value,
    )

    function anchor(scope: RouterLinkScope = {}) {
      return h(
        parts.Root,
        {
          ...attrs,
          href: props.href ?? scope.href ?? (typeof props.to === 'string' ? props.to : undefined),
          active: Boolean(props.exact ? scope.isExactActive : scope.isActive),
          disabled: props.disabled,
          onNavigate: scope.navigate,
        },
        slots as Slots,
      )
    }

    return () =>
      routed.value && RouterLink
        ? h(RouterLink, { to: props.to, replace: props.replace, custom: true }, { default: anchor })
        : anchor()
  },
})

export { LinkRoot }
