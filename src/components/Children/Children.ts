import {
  cloneVNode,
  Comment,
  defineComponent,
  Fragment,
  h,
  mergeProps,
  Text,
  type Component,
  type FunctionalComponent,
  type PropType,
  type VNode,
} from 'vue'

function firstElement(nodes: VNode[]): VNode | undefined {
  for (const node of nodes) {
    if (node.type === Fragment) {
      const child = firstElement(node.children as VNode[])
      if (child) return child
    } else if (node.type !== Comment && node.type !== Text) {
      return node
    }
  }
}

function elementOf(value: unknown): Element | null {
  let node = (value as { $el?: Node } | null)?.$el ?? (value as Node | null)
  while (node && !(node instanceof Element)) node = node.nextSibling
  return node
}

function joinDescriptions(child: VNode, nodeAttrs: Record<string, unknown>) {
  const own = child.props?.['aria-describedby']
  const added = nodeAttrs['aria-describedby']
  return own && added ? { ...nodeAttrs, 'aria-describedby': `${own} ${added}` } : nodeAttrs
}

export default defineComponent({
  name: 'Children',
  inheritAttrs: false,
  props: {
    as: { type: [String, Object, Function] as PropType<string | Component>, default: 'div' },
    asChild: Boolean,
    children: { type: Function as PropType<FunctionalComponent>, default: undefined },
  },
  setup(props, { attrs, slots, expose }) {
    let element: Element | null = null
    const setElement = (value: unknown) => {
      element = elementOf(value)
    }

    /* A ref on Children gets this $el: the child's own $el can be a fragment's text node. */
    expose({
      get $el() {
        return element
      },
    })

    const content = () => (props.children ? { default: () => [h(props.children!)] } : slots)

    // With asChild, the slot's first element is the root: it keeps its own children unless children is given.
    function renderAsChild(nodeAttrs: Record<string, unknown>): VNode | null {
      const child = firstElement(slots.default?.() ?? [])
      if (!child) return null

      const childAttrs = joinDescriptions(child, nodeAttrs)
      if (!props.children) return cloneVNode(child, childAttrs, true)

      return h(
        child.type as string | Component,
        mergeProps(child.props ?? {}, childAttrs),
        content(),
      )
    }

    return () => {
      const nodeAttrs = { ...attrs, ref: setElement }
      return props.asChild ? renderAsChild(nodeAttrs) : h(props.as, nodeAttrs, content())
    }
  },
})
