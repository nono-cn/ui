import { defineComponent, onMounted, onUpdated, ref } from 'vue'
import { applyForce } from '@test/showcase/forceStates'

function unbreakableHyphens(text: string) {
  return text.replaceAll('-', '-⁠')
}

export const Part = defineComponent({
  props: {
    name: { type: String, required: true },
    force: { type: String, default: undefined },
    target: { type: String, default: undefined },
  },
  setup(props, { slots }) {
    const figure = ref<HTMLElement>()

    function force() {
      const element = props.target
        ? figure.value?.querySelector(props.target)
        : figure.value?.querySelector(':scope > :not(figcaption)')
      applyForce(element, props.force)
    }

    onMounted(force)
    onUpdated(force)

    return () => (
      <figure ref={figure} data-showcase-part={props.name}>
        {slots.default?.()}
        <figcaption>{unbreakableHyphens(props.name)}</figcaption>
      </figure>
    )
  },
})
