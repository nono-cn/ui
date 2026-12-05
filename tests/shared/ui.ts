import { expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import type { VNodeChild } from 'vue'

type View = (props: Record<string, unknown>) => VNodeChild

interface UiTestsOptions {
  name: string
  nodes: string[]
  render: View
}

interface AttrsTestsOptions {
  name: string
  render: View
}

const kebab = (key: string) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

async function probedNodes(view: View, props: Record<string, unknown>) {
  const screen = await render(() => view(props))

  return [...screen.container.querySelectorAll<HTMLElement>('[data-probe]')].map(
    (element) => element.dataset.ui,
  )
}

export function uiTests({ name, nodes, render: view }: UiTestsOptions) {
  it.each(nodes)('ui.%s reaches only its node', async (node) => {
    const ui = { [node]: () => ({ 'data-probe': '' }) }

    expect(await probedNodes(view, { ui })).toEqual([`${name}-${kebab(node)}`])
  })
}

export function attrsTests({ name, render: view }: AttrsTestsOptions) {
  it('reach only the root', async () => {
    expect(await probedNodes(view, { 'data-probe': '' })).toEqual([`${name}-root`])
  })
}
