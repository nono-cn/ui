import {
  cloneVNode,
  Comment,
  defineComponent,
  Fragment,
  h,
  mergeProps,
  Text,
  type Component,
  type PropType,
  type VNode,
} from 'vue'

type Attrs = Record<string, unknown>

const isListener = (key: string) => /^on[A-Z]/.test(key)

function flatten(nodes: VNode[]): VNode[] {
  return nodes.flatMap((node) =>
    node.type === Fragment ? flatten(node.children as VNode[]) : [node],
  )
}

function mergeAttrs(attrs: Attrs, own: Attrs): Attrs {
  const merged: Attrs = mergeProps(attrs, own)

  for (const key of Object.keys(own)) {
    if (own[key] === undefined) merged[key] = attrs[key]
    else if (isListener(key) && attrs[key]) {
      // Its own listeners run first, so that their preventDefault stops the ones of ui-sdk.
      // One given twice, here and through a slot's `props`, runs once.
      const listeners = [...new Set([own[key], attrs[key]].flat())]
      merged[key] = listeners.length > 1 ? listeners : listeners[0]
    }
  }

  // The clone keeps the child's ref, which belongs to the component that wrote it.
  delete merged.ref
  return merged
}

function renderAsChild(attrs: Attrs, nodes: VNode[]): VNode | null {
  const child = flatten(nodes).find(({ type }) => type !== Comment && type !== Text)
  if (!child) return null

  return cloneVNode({ ...child, props: {} }, mergeAttrs(attrs, child.props ?? {}))
}

export default defineComponent({
  name: 'Primitive',
  inheritAttrs: false,
  props: {
    as: { type: [String, Object, Function] as PropType<string | Component>, default: 'div' },
    asChild: Boolean,
  },
  setup(props, { attrs, slots }) {
    return () =>
      props.asChild
        ? renderAsChild(attrs, slots.default?.() ?? [])
        : h(props.as, attrs, { default: slots.default })
  },
})
