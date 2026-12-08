---
name: component-tests
description: How to test a component of @nono/ui. Use whenever writing, reviewing or deciding what to test for a component in src/components, including its visual (screenshot) tests and its behavior tests, or when asked which tests a component needs.
---

# Test a component

## The rule

Test only our own logic.

- **Already tested elsewhere is not tested again.** ui-sdk tests its primitives and helpers (roles it writes, `animateOut`, focus helpers, ARIA checks). `useUi` has its own tests for how `ui` and attrs merge (later layers win, classes merge, styles combine, `on*`, `data-ui` and `data-slot` are dropped, `exclude`). Another component's props are that component's tests: passing `variant` through `closeButton` to `Button` is not an Alert test. What Vue or the browser does is not ours either: `defineModel` emits `update:<model>`, a `<button>` activates with Enter and Space.
- **What the component decides is tested.** A default it sets, a condition it checks, an order it relies on (`onClick: close` after the spread of `closeButton`), a prop it reads to choose behavior (`finalFocus`), what it emits and exposes.
- **Visible → visual test. Not visible → behavior test.** If a screenshot shows it (which nodes render, variants, colors, sizes, a class from `ui`, a slot's content, an invalid value falling back to the default look), it goes in the showcase. If it doesn't (roles and ARIA, accessible names, events, `v-model`, expose, focus, keyboard, timing), it's a behavior test.

Before writing a test, say which of our lines it protects. If none, don't write it.

## Files

`src/components/<Component>/__tests__/<Component>.spec.browser.tsx`, one file with both kinds. They run in Docker Chromium: Docker Desktop must be open, then `npm run browser:up`. Run one file with `npx vitest run <path>`.

Import the component from `@nono/ui`, like an external consumer; `render` from `vitest-browser-vue`, `userEvent` and `page` from `vitest/browser`, `showcase` and `Part` from `@test/showcase/showcase` and `@test/showcase/Part`, and `uiTests` and `attrsTests` from `@test/shared/ui`.

## Visual tests

Write the stories in `src/components/<Component>/__tests__/<Component>.stories.vue`, one `Story` per row and one `Part` per case, as in `src/components/Button/__tests__/Button.stories.vue`, and pass it to `showcase({ stories })`. `npm run dev` shows them live at `/stories/<component>`, the same as the screenshot. Force a pseudo-state with `force` on the `Part` (`force="hover"`, `force="hover focus-visible"`); it goes to the part's first element, or to the one matching `target` (`target="[data-ui=select-trigger]"`). Iterate colors over `exampleColors` from `@docs/config/colors`, the theme colors plus the custom ones defined there. Each `Part` shows its `name` underneath, so name it after what it is: the color in a variants × colors story, the size in a sizes story. One story per axis (variants × colors, content combinations, slots, long text, RTL, mobile). It captures light and dark; `npm run test:update` rewrites the screenshots, so look at the new ones before keeping them.

## Behavior tests

Group by the component's API, in the order of its docs:

```ts
describe('<Component>', () => {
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

Leave out a `describe` with nothing of ours to test. Every component has `ui` and `attrs`: `view<Component>` (`viewButton`) returns it with the props it receives and whatever else makes all its nodes render. A node that only renders after an interaction, like Button's loading icon, gets its own `uiTests` with a view for that case (`viewPendingButton`) and `act`, an action named after it (`pressButton`) that receives the container, runs after rendering and waits until the node is there. Both helpers check that each `ui` key and the attrs reach only their node and override `id`, `role`, `aria-label`, `class`, `style` and `data-*`. List what cannot be overridden in `kept`, any attribute (`uiTests({ kept: { image: ['src', 'aria-hidden'] } })`, `attrsTests({ kept: ['role'] })`), matching `kept` in the docs, and pass `node` to `attrsTests` when the attrs go to a node other than the root. So a component test checks only the default value it sets (`role` is `img` by default), never that it can be overridden.

- Put the selectors at the top: `const ROOT = '[data-ui="alert-root"]'`, `const CLOSE_BUTTON = '[data-ui="alert-close-button"]'`.
- Name the expose handle `expose`, typed with the component's `*Expose`.
- Name a test after the contract it protects (`does not move focus without finalFocus`), not after what the browser does.
- Wait with `await expect.poll(fn).toBe…` for what settles later, like a node leaving the DOM.
- Test a translated text by its key, not its translation: provide a made-up message with `provideLocale('en', { messages: { close: 'close-message' } })` and expect that. Translations are tested in `src/i18n`.
- Transitions and animations run at 0s in tests (`tests/setup/browser.css`). When behavior depends on one, like focus while an exit fade makes the root inert, turn it back on for that `describe` with a `<style>` that targets the node by `data-ui`, added in `beforeAll` and removed in `afterAll`.

## Break it on purpose

For each test, break the line it protects (remove the condition, move the spread, skip the call), run the tests, confirm that test fails, then restore the file. A test that still passes protects nothing: fix it or delete it. Report which breaks were caught.

## Probes

To learn how something behaves (which attributes ui-sdk keeps, where focus lands), write a throwaway `probe.spec.browser.tsx`. `console.log` from the browser doesn't reach the terminal: collect lines and `throw new Error(lines.join('\n'))` at the end. Delete the probe and its `__screenshots__/probe.spec.browser.tsx/` folder when done.
