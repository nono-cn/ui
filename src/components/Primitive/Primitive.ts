import {
  cloneVNode,
  Comment,
  defineComponent,
  Fragment,
  getCurrentInstance,
  h,
  isVNode,
  mergeProps,
  onMounted,
  onUpdated,
  queuePostFlushCb,
  Text,
  warn,
  type Component,
  type ComponentInternalInstance,
  type PropType,
  type VNode,
  type VNodeArrayChildren,
} from 'vue'

type Attrs = Record<string, unknown>

const isListener = (key: string) => /^on[A-Z]/.test(key)

function flatten(node: unknown): unknown[] {
  if (Array.isArray(node)) return node.flatMap(flatten)
  return isVNode(node) && node.type === Fragment ? flatten(node.children) : [node]
}

const isElement = (node: unknown): node is VNode =>
  isVNode(node) && node.type !== Comment && node.type !== Text

function isText(node: unknown) {
  const text = isVNode(node) && node.type === Text ? node.children : node
  return typeof text === 'number' || (typeof text === 'string' && text.trim() !== '')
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

function renderAsChild(attrs: Attrs, slot: unknown): VNode {
  const nodes = flatten(slot)
  const child = nodes.find(isElement)

  // ui-sdk fails without an element to bind to, even when there is nothing to show.
  if (!child) {
    return nodes.some(isText)
      ? h('span', attrs, nodes as VNodeArrayChildren)
      : h('span', { ...attrs, hidden: true })
  }

  if (nodes.some((node) => node !== child && (isElement(node) || isText(node)))) {
    warn('This slot takes one element: the first one renders, and the rest is left out.')
  }

  return cloneVNode({ ...child, props: {} }, mergeAttrs(attrs, child.props ?? {}))
}

// Vue does not call the ref of a component again when its element changes, and ui-sdk would stay
// bound to the old one. Rendering its owner does, here and in the primitives around it.
function refreshRefs(primitive: ComponentInternalInstance) {
  let instance: ComponentInternalInstance | null = primitive
  while (instance) {
    const owner: ComponentInternalInstance | null = instance.parent
    if (owner && instance.type === primitive.type) queuePostFlushCb(owner.update)
    instance = owner
  }
}

export default defineComponent({
  name: 'Primitive',
  inheritAttrs: false,
  props: {
    as: [String, Object, Function] as PropType<string | Component>,
    asChild: Boolean,
  },
  setup(props, { attrs, slots }) {
    const instance = getCurrentInstance()!
    let element: unknown

    onMounted(() => {
      element = instance.subTree.el
    })

    onUpdated(() => {
      if (instance.subTree.el === element) return
      element = instance.subTree.el
      refreshRefs(instance)
    })

    return () =>
      props.asChild
        ? renderAsChild(attrs, slots.default?.())
        : h(props.as || 'div', attrs, { default: slots.default })
  },
})
