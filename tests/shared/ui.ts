import { expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { camelize, type Component, type VNodeChild } from 'vue'
import { all, one } from '@test/shared/dom'
import { handed, received } from '@test/shared/received'

type View = (props: Record<string, unknown>) => VNodeChild
type Act = (container: HTMLElement) => Promise<void>

interface PropsExcept {
  component: Component
  except: readonly string[]
}

type Excluded = readonly (string | Component | PropsExcept)[]

interface UiTestOptions {
  name: string
  nodes: Record<string, Excluded>
  states?: Record<string, Component>
  render: View
}

interface AttrsTestOptions {
  name: string
  node?: string
  exclude?: Excluded
  ui?: boolean
  listeners?: boolean
  render: View
}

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

// Vue keeps the listeners of an element under a symbol, each with one function or a list.
function listenerCounts(element: Element): Record<string, number> {
  const key = Object.getOwnPropertySymbols(element).find(
    ({ description }) => description === '_vei',
  )
  const listeners = key
    ? (element as unknown as Record<symbol, Record<string, { value: unknown } | undefined>>)[key]!
    : {}

  return Object.fromEntries(
    Object.entries(listeners).flatMap(([name, listener]) =>
      listener ? [[name, [listener.value].flat().length]] : [],
    ),
  )
}

const exceptKept = (kept: readonly string[] = []) =>
  kept.length ? ` except the kept ones: [${kept.join(', ')}]` : ''

const givenAttributes = ['id', 'aria-label', 'class', 'style', 'data-probe']

const described = (component: Component) =>
  component as { name?: string; __name?: string; props?: object }

const nameOf = (component: Component) => described(component).name ?? described(component).__name

const propNames = (component: Component) => Object.keys(described(component).props ?? {})

const isPropsExcept = (item: Component | PropsExcept): item is PropsExcept => 'except' in item

const excludedProps = (item: Component | PropsExcept): PropsExcept =>
  isPropsExcept(item) ? item : { component: item, except: [] }

const excludedLabel = (item: Excluded[number]) => {
  if (typeof item === 'string') return item
  const { component, except } = excludedProps(item)
  const others = except.length ? ` other than ${except.join(' and ')}` : ''
  return `the props of ${nameOf(component)}${others}`
}

const exceptExcluded = (exclude: Excluded) =>
  exclude.length ? `, except ${exclude.map(excludedLabel).join(', ')}` : ''

// Not its marks without a value (`hidden`, `data-closed`), which have none to compare.
const ownAttributes = (element: Element) =>
  element
    .getAttributeNames()
    .filter((key) => !['data-ui', 'data-slot'].includes(key) && element.getAttribute(key) !== '')

async function expectReachesOnly(
  dataUi: string,
  exclude: Excluded,
  view: (given: Record<string, string>) => VNodeChild,
) {
  const selector = `[data-ui="${dataUi}"]`
  const parts = exclude.filter((item) => typeof item !== 'string').map(excludedProps)
  const excluded = [
    ...exclude.filter((item) => typeof item === 'string'),
    ...parts.flatMap(({ component, except }) =>
      propNames(component).filter((name) => !except.includes(name)),
    ),
  ]
  const isExcluded = (key: string) => excluded.map(camelize).includes(camelize(key))
  const { unmount } = await render(() => view({}))
  const own = ownAttributes(one(selector)!)
  await unmount()
  const attributes = [...new Set([...givenAttributes, ...own, ...excluded])]
  const given = Object.fromEntries(attributes.map((key) => [key, probeValue(key)]))
  const reaches = (key: string) =>
    isOverridden(one(selector) as HTMLElement, key) ||
    parts.some(({ component }) => received(selector, component)!.props[key] === given[key])

  await render(() => view(given))

  expect(attributes.filter(reaches)).toEqual(attributes.filter((key) => !isExcluded(key)))
  expect(all('[data-probe]').map((element) => element.getAttribute('data-ui'))).toEqual([dataUi])
}

/** All the props of a component but some, for the nodes of `uiTest`. */
export const propsExcept = (component: Component, except: readonly string[]): PropsExcept => ({
  component,
  except,
})

// `exclude`: what does not reach the node, an attribute or a component for all its props.
// `states`: the ui-sdk part whose state each function receives.
export function uiTest({ name, nodes, states = {}, render: view }: UiTestOptions) {
  for (const [node, exclude] of Object.entries(nodes)) {
    it(`ui.${node} reaches only its node${exceptExcluded(exclude)}`, async () => {
      await expectReachesOnly(`${name}-${kebab(node)}`, exclude, (given) =>
        view({ ui: { [node]: () => given } }),
      )
    })
  }

  for (const [node, part] of Object.entries(states)) {
    it(`ui.${node} receives the state of ${nameOf(part)}`, async () => {
      const resolver = vi.fn<(state: unknown) => object>(() => ({}))
      await render(() => view({ ui: { [node]: resolver } }))
      const { state } = await handed(`[data-ui="${name}-${kebab(node)}"]`, part)
      expect(resolver.mock.lastCall![0]).toBe(state)
    })
  }
}

// `ui`: false when the node has no function in `ui`.
export function attrsTest({
  name,
  node = 'root',
  exclude = [],
  ui = true,
  listeners = false,
  render: view,
}: AttrsTestOptions) {
  const dataUi = `${name}-${kebab(node)}`

  it(`they reach only the ${node}${exceptExcluded(exclude)}`, async () => {
    await expectReachesOnly(dataUi, exclude, view)
  })

  if (ui) {
    it(`the ones that ui.${node} gives too are the ones of ui.${node}`, async () => {
      const given = { 'data-probe': 'attrs', ui: { [node]: () => ({ 'data-probe': 'ui' }) } }
      await render(() => view(given))
      expect(one(`[data-ui="${dataUi}"]`)).toHaveAttribute('data-probe', 'ui')
    })
  }

  if (listeners) {
    it(`the ${node} keeps its own listeners, with the given ones`, async () => {
      const count = async (props: Record<string, unknown>) => {
        const { container } = await render(() => view(props))
        return listenerCounts(container.querySelector(`[data-ui="${dataUi}"]`)!)
      }
      const own = await count({})
      const given = Object.fromEntries(Object.keys(own).map((key) => [key, () => undefined]))

      expect(own).not.toEqual({})
      expect(await count(given)).toEqual(
        Object.fromEntries(Object.entries(own).map(([key, total]) => [key, total + 1])),
      )
    })
  }
}

/** @deprecated Use `uiTest`, with a `Prop ui` requirement in the spec. */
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

/** @deprecated Use `attrsTest`, with an `Attrs` requirement in the spec. */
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
