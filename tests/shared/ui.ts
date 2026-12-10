import { expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import type { VNodeChild } from 'vue'

type View = (props: Record<string, unknown>) => VNodeChild
type Act = (container: HTMLElement) => Promise<void>

interface UiTestsOptions {
  name: string
  nodes: string[]
  render: View
  kept?: Record<string, readonly string[]>
  act?: Act
}

interface AttrsTestsOptions {
  name: string
  render: View
  node?: string
  kept?: readonly string[]
}

const overrides: Record<string, string> = {
  id: 'probe-id',
  role: 'probe-role',
  'aria-label': 'probe-label',
  'aria-labelledby': 'probe-labelledby',
  class: 'probe-class',
  style: 'outline-color: rgb(1, 2, 3)',
  'data-probe': 'probe-data',
}

const checks: Record<string, (element: HTMLElement) => boolean> = {
  class: (element) => element.classList.contains(overrides.class!),
  style: (element) => element.style.outlineColor === 'rgb(1, 2, 3)',
}

const probeValue = (attribute: string) => overrides[attribute] ?? `probe-${attribute}`

const isOverridden = (element: HTMLElement, attribute: string) =>
  checks[attribute]?.(element) ?? element.getAttribute(attribute) === probeValue(attribute)

const probedAttributes = (kept: readonly string[]) => [
  ...new Set([...Object.keys(overrides), ...kept]),
]

const kebab = (key: string) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

async function probedNodes(view: View, props: Record<string, unknown>, act?: Act) {
  const screen = await render(() => view(props))
  await act?.(screen.container)

  return [...screen.container.querySelectorAll<HTMLElement>('[data-probe]')].map(
    (element) => element.dataset.ui,
  )
}

async function expectOverrides(
  view: View,
  props: (attributes: Record<string, string>) => Record<string, unknown>,
  node: string,
  kept: readonly string[] = [],
  act?: Act,
) {
  const attributes = probedAttributes(kept)
  const screen = await render(() =>
    view(
      props(Object.fromEntries(attributes.map((attribute) => [attribute, probeValue(attribute)]))),
    ),
  )
  await act?.(screen.container)
  const element = screen.container.querySelector<HTMLElement>(`[data-ui="${node}"]`)!

  expect(
    Object.fromEntries(
      attributes.map((attribute) => [attribute, isOverridden(element, attribute)]),
    ),
  ).toEqual(
    Object.fromEntries(attributes.map((attribute) => [attribute, !kept.includes(attribute)])),
  )
}

async function expectKept(
  view: View,
  props: (attributes: Record<string, string>) => Record<string, unknown>,
  node: string,
  attribute: string,
  act?: Act,
) {
  const screen = await render(() => view(props({ [attribute]: probeValue(attribute) })))
  await act?.(screen.container)
  const element = screen.container.querySelector<HTMLElement>(`[data-ui="${node}"]`)!

  expect(isOverridden(element, attribute)).toBe(false)
}

const exceptKept = (kept: readonly string[] = []) =>
  kept.length ? ` except the kept ones: [${kept.join(', ')}]` : ''

export function uiTests({ name, nodes, render: view, kept = {}, act }: UiTestsOptions) {
  it.each(nodes)('ui.%s reaches only its node', async (node) => {
    const ui = { [node]: () => ({ 'data-probe': '' }) }

    expect(await probedNodes(view, { ui }, act)).toEqual([`${name}-${kebab(node)}`])
  })

  for (const node of nodes) {
    it(`ui.${node} overrides every attribute${exceptKept(kept[node])}`, async () => {
      await expectOverrides(
        view,
        (attributes) => ({ ui: { [node]: () => attributes } }),
        `${name}-${kebab(node)}`,
        kept[node],
        act,
      )
    })

    it.each(kept[node] ?? [])(`ui.${node} keeps %s when passed alone`, async (attribute) => {
      await expectKept(
        view,
        (attributes) => ({ ui: { [node]: () => attributes } }),
        `${name}-${kebab(node)}`,
        attribute,
        act,
      )
    })
  }
}

export function attrsTests({ name, render: view, node = 'root', kept = [] }: AttrsTestsOptions) {
  it(`reach only the ${node}`, async () => {
    expect(await probedNodes(view, { 'data-probe': '' })).toEqual([`${name}-${kebab(node)}`])
  })

  it(`override every attribute${exceptKept(kept)}`, async () => {
    await expectOverrides(view, (attributes) => attributes, `${name}-${kebab(node)}`, kept)
  })

  it.each(kept)('keep %s when passed alone', async (attribute) => {
    await expectKept(view, (attributes) => attributes, `${name}-${kebab(node)}`, attribute)
  })
}
