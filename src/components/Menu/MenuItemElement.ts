import {
  defineComponent,
  getCurrentInstance,
  h,
  mergeProps,
  type Component,
  type PropType,
} from 'vue'
import type { LinkTo } from '@/components/Link/types'

interface RouterLinkScope {
  href?: string
  navigate?: (event: MouseEvent) => unknown
}

export default defineComponent({
  name: 'MenuItemElement',
  inheritAttrs: false,
  props: {
    href: { type: String, default: undefined },
    to: { type: [String, Object] as PropType<LinkTo>, default: undefined },
  },
  setup(props, { attrs, slots }) {
    const RouterLink = getCurrentInstance()?.appContext.components.RouterLink as
      Component | undefined

    return () => {
      const external = typeof props.to === 'string' && /^([a-z][\w+.-]*:|\/\/)/i.test(props.to)

      if (RouterLink && props.to !== undefined && !props.href && !external) {
        return h(
          RouterLink,
          { to: props.to, custom: true },
          {
            default: (link: RouterLinkScope) =>
              h(
                'a',
                mergeProps(attrs, { href: link.href, onClick: link.navigate }),
                slots.default?.(),
              ),
          },
        )
      }

      const href = props.href ?? (typeof props.to === 'string' ? props.to : undefined)
      if (href) return h('a', { ...attrs, href }, slots.default?.())

      return h('div', attrs, slots.default?.())
    }
  },
})
