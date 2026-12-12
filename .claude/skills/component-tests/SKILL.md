---
name: component-tests
description: How to test a component of @nono/ui. Use whenever writing, reviewing or deciding what to test for a component in src/components, including its snapshot tests and its behavior tests, or when asked which tests a component needs.
---

# Test a component

## The rule

Test only our own logic.

- **Already tested elsewhere is not tested again.** ui-sdk tests its primitives and helpers (roles it writes, `animateOut`, focus helpers, ARIA checks). `useUi` has its own tests for how `ui` and attrs merge (later layers win, classes merge, styles combine, `on*`, `data-ui` and `data-slot` are dropped, `exclude`). Another component's props are that component's tests: passing `variant` through `closeButton` to `Button` is not an Alert test. What Vue or the browser does is not ours either: `defineModel` emits `update:<model>`, a `<button>` activates with Enter and Space.
- **What the component decides is tested.** A default it sets, a condition it checks, an order it relies on (`onClick: close` after the spread of `closeButton`), a prop it reads to choose behavior (`finalFocus`), what it emits and exposes.
- **Rendered markup → snapshot. Interaction or timing → behavior test.** If the HTML for some props and slots shows it (which nodes render, the classes of a variant or size, the color variables, a slot's content, an invalid value falling back to the default, the `role`, `aria-*` and `data-*` that ui-sdk writes from a prop we pass, like Separator's `orientation` and `decorative`), it's a snapshot case. If it needs an action, time or an API to observe (events, `v-model`, expose, focus, keyboard, a pending state, a prop passed to ui-sdk that the HTML doesn't show, like Button's `pendingAnnouncement`), it's a behavior test.

Before writing a test, say which of our lines it protects. If none, don't write it.

## Files

`tests/packages/components/<Component>/<Component>.spec.browser.tsx`, one file with both kinds. They run in Playwright's Chromium, installed once with `npx playwright install chromium`. Run one file with `npx vitest run <path>`.

Import the component from `@nono/ui`, like an external consumer; `mount` from `@vue/test-utils`, `render` from `vitest-browser-vue`, `userEvent` and `page` from `vitest/browser`, and `uiTests` and `attrsTests` from `@test/shared/ui`.

## Structure

Two blocks under the component, snapshots first:

```ts
describe('<Component>', () => {
  describe('snapshots', () => {})
  describe('behavior', () => {})
})
```

## Snapshot tests

As in Nuxt UI: named cases that mount the component with `mount` and compare `wrapper.html()` with `toMatchSnapshot()`, as in `tests/packages/components/Icon/Icon.spec.browser.tsx`. A `snapshots(cases)` helper at the top runs the `it.each` with the props every case needs (Icon's `name`), and `describe('snapshots')` has one `describe` per prop or slot that changes the markup, in the order of the docs, each calling it with its cases:

```ts
const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, options) => {
    expect(mount(<Component>, options).html()).toMatchSnapshot()
  })

describe('snapshots', () => {
  describe('size', () => {
    snapshots([
      ...<component>Sizes.map((size): Case => [size, { props: { size } }]),
      ['unknown', { props: { size: 'xxl' } }],
    ])
  })
})
```

Type a case as `[name, { props, slots }, expects?]` and name it only by what sets it apart inside its `describe`, without `with` or articles: `xl` and `unknown` under `size`, `custom token` under `color`, `default and shortcut` under `slots`. `expects` is optional: leave it out when the name already says it all, like the cases mapped from an exported constant (`horizontal`, `vertical`), and write it when the case shows something its name doesn't. It says in one line what that case's snapshot must show, so the whole casuistry reads in the spec without opening the `.snap`: the nodes that render or not, and the `role`, `aria-*`, `data-*` and fallbacks that set this case apart (`shipping has aria-disabled="true"; payment has none because linear skips the disabled step`, `falls back to horizontal`). Write it from the stored snapshot, never from memory, and update it when the snapshot changes. It is internal: the helper ignores it and the snapshots page does not show it. Add one case per value that changes the markup: every variant, size and theme color, a custom color token, a color that is not a token, each content combination, each slot alone, a slot with the prop it replaces only when the component chooses between them with a condition of its own (a `v-if` on the slot and a `v-else` with the prop), not when the prop is just the slot's fallback content (`<slot name="label">{{ item.label }}</slot>`: Vue already replaces it), and each invalid value that falls back. Map over the exported constants (`iconSizes`, `themeColors`) so a new value gets its case. A case that a cast makes possible, like an invalid value, types its props as the component's `*Props` in the helper. Snapshots see the HTML, not the CSS: a token or style change does not fail them. `npx vitest run <path> --update` rewrites `__snapshots__/<Component>.spec.browser.tsx.snap`, so read its diff before keeping it. In dev, the docs page `/snapshots/<component>` renders every stored case, one section per `describe`. When the default layout doesn't fit the component (it squeezes a `w-full` root to `w-40`), set `snapshots` in its docs config (`docs/config/components/<component>.ts`): `cases` is the class of the container that holds a group's cases, `preview` the class of each case's wrapper, like Stepper's `{ cases: 'flex flex-col gap-8', preview: 'w-xl' }`.

## Behavior tests

Inside `describe('behavior')`, group by the component's API, in the order of its docs:

```ts
describe('behavior', () => {
  describe('props', () => {
    describe('ui', () => {
      uiTests({ name: '<component>', nodes: [/* every ui key */], render: view<Component> })
    })
    describe('<prop>', () => {
      /* one describe per prop with logic of its own */
    })
  })
  describe('attrs', () => {
    attrsTests({ name: '<component>', render: view<Component> })
    /* one describe per attribute the component reads, like aria-label */
  })
  describe('emits', () => {})
  describe('slots', () => {})
  describe('expose', () => {})
  describe('keyboard', () => {})
})
```

Leave out a `describe` with nothing of ours to test. Every component has `ui` and `attrs`: `view<Component>` (`viewButton`) returns it with the props it receives and whatever else makes all its nodes render. A node that only renders after an interaction, like Button's loading icon, gets its own `uiTests` with a view for that case (`viewPendingButton`) and `act`, an action named after it (`pressButton`) that receives the container, runs after rendering and waits until the node is there. Both helpers check that each `ui` key and the attrs reach only their node and override `id`, `role`, `aria-label`, `aria-labelledby`, `class`, `style` and `data-*`. List what cannot be overridden in `kept`, any attribute (`uiTests({ kept: { image: ['src', 'aria-hidden'] } })`, `attrsTests({ kept: ['role'] })`), matching `kept` in the docs, and pass `node` to `attrsTests` when the attrs go to a node other than the root. So a component test checks only the default value it sets (`role` is `img` by default), never that it can be overridden.

- Put the selectors at the top: `const ROOT = '[data-ui="alert-root"]'`, `const CLOSE_BUTTON = '[data-ui="alert-close-button"]'`.
- Name the expose handle `expose`, typed with the component's `*Expose`.
- Name a test after the contract it protects (`does not move focus without finalFocus`), not after what the browser does.
- Wait with `await expect.poll(fn).toBe…` for what settles later, like a node leaving the DOM.
- Test a translated text by its key, not its translation: provide a made-up message with `provideLocale('en', { messages: { close: 'close-message' } })` and expect that. Translations are tested in `src/i18n`.
- Transitions and animations run at 0s in tests (`tests/setup/browser.css`). When behavior depends on one, like focus while an exit fade makes the root inert, turn it back on for that `describe` with a `<style>` that targets the node by `data-ui`, added in `beforeAll` and removed in `afterAll`.

## Break it on purpose

For each test, break the line it protects (remove the condition, move the spread, skip the call), run the tests, confirm that test fails, then restore the file. A test that still passes protects nothing: fix it or delete it. Report which breaks were caught.

## Probes

To learn how something behaves (which attributes ui-sdk keeps, where focus lands), write a throwaway `probe.spec.browser.tsx`. `console.log` from the browser doesn't reach the terminal: collect lines and `throw new Error(lines.join('\n'))` at the end. Delete the probe and its `__snapshots__/probe.spec.browser.tsx.snap` when done.
