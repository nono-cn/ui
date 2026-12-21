import { expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { shallowRef, type VNodeChild } from 'vue'

type View = (props: Record<string, unknown>) => VNodeChild

interface ReactivityTestsOptions {
  render: View
  changes: Record<string, readonly [from: unknown, to: unknown]>
}

const markup = (container: HTMLElement) => {
  const clone = container.cloneNode(true) as HTMLElement
  for (const element of clone.querySelectorAll('*')) {
    const attributes = [...element.attributes].sort((a, b) => a.name.localeCompare(b.name))
    for (const { name } of attributes) element.removeAttribute(name)
    for (const { name, value } of attributes) element.setAttribute(name, value)
  }
  return clone.innerHTML
}

export function reactivityTests({ render: view, changes }: ReactivityTestsOptions) {
  it.each(Object.entries(changes))(
    'follows %s when it changes after mounting',
    async (prop, [from, to]) => {
      const expected = (await render(() => view({ [prop]: to }))).container
      const props = shallowRef<Record<string, unknown>>({ [prop]: from })
      const actual = (await render(() => view(props.value))).container

      expect(markup(actual)).not.toBe(markup(expected))

      props.value = { [prop]: to }

      await expect.poll(() => markup(actual)).toBe(markup(expected))
    },
  )
}
