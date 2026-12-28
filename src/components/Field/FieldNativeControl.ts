import { cloneVNode, defineComponent, type PropType, type VNode } from 'vue'
import { useFormFieldControl } from '@/composables/useFormFieldControl'

const controlTags = ['input', 'select', 'textarea', 'button']

const isNativeControl = (node: VNode) =>
  typeof node.type === 'string' && controlTags.includes(node.type) && node.props?.type !== 'hidden'

export default defineComponent({
  name: 'FieldNativeControl',
  inheritAttrs: false,
  props: {
    content: { type: Function as PropType<() => unknown>, default: undefined },
  },
  setup(props) {
    const control = useFormFieldControl()

    function withField(node: VNode) {
      const own: Record<string, unknown> = { ...node.props, ref: undefined }
      const { ref, ...attrs } = control.attrs({
        ...own,
        name: control.name.value ?? own.name,
      }) as Record<string, unknown>
      const clone = cloneVNode(node, { ref } as Record<string, unknown>, true)
      clone.props = attrs
      return clone
    }

    return () => {
      const nodes = (props.content?.() ?? []) as VNode[]
      const index = nodes.findIndex(isNativeControl)
      return index === -1 ? nodes : nodes.map((node, i) => (i === index ? withField(node) : node))
    }
  },
})
