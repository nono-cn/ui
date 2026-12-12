---
name: component-tests
description: How to test a component of @nono/ui. Use whenever writing, reviewing or deciding what to test for a component in src/components, including its snapshot tests and its behavior tests, or when asked which tests a component needs.
---

# Test a component

## 1. The rule

Test only our own logic.

**Not ours, not tested:**

- ui-sdk's primitives and helpers: roles it writes, `animateOut`, focus helpers, ARIA checks.
- `useUi`: how `ui` and attrs merge (later layers win, classes merge, styles combine, `on*`, `data-ui` and `data-slot` are dropped, `exclude`). It has its own tests.
- Another component's props: passing `variant` through `closeButton` to `Button` is not an Alert test.
- Vue and the browser: `defineModel` emits `update:<model>`, a `<button>` activates with Enter and Space.

**Ours, tested:**

- A default it sets.
- A condition it checks.
- An order it relies on (`onClick: close` after the spread of `closeButton`).
- A prop it reads to choose behavior (`finalFocus`).
- What it emits and exposes.

**Which kind of test:**

| What shows it                     | Kind     | Examples                                                                                                                                                                                                                              |
| --------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The HTML for some props and slots | Snapshot | which nodes render, the classes of a variant or size, color variables, a slot's content, an invalid value falling back, the `role`, `aria-*` and `data-*` ui-sdk writes from a prop we pass (Separator's `orientation`, `decorative`) |
| An action, time or an API         | Behavior | events, `v-model`, expose, focus, keyboard, a pending state, a prop passed to ui-sdk that the HTML doesn't show (Button's `pendingAnnouncement`)                                                                                      |

Before writing a behavior test, say which of our lines it protects. If none, don't write it. Snapshots go further: they are also the visual record of every state (see [Cases](#cases)).

## 2. Files and imports

- **Path:** `tests/packages/components/<Component>/<Component>.spec.browser.tsx`, one file with both kinds.
- **Snapshots:** `tests/packages/components/<Component>/__snapshots__/<Component>.spec.browser.tsx.snap`.
- **Imports:**
  - The component and its constants from `@nono/ui`, like an external consumer.
  - `mount` from `@vue/test-utils`.
  - `render` from `vitest-browser-vue`.
  - `userEvent` and `page` from `vitest/browser`.
  - `uiTests` and `attrsTests` from `@test/shared/ui`.
  - `slot` from `@test/shared/slots`, the placeholder for slot snapshots.

## 3. Structure

Two blocks under the component, snapshots first:

```ts
describe('<Component>', () => {
  describe('snapshots', () => {})
  describe('behavior', () => {})
})
```

## 4. Snapshot tests

### The helper

Named cases that mount the component with `mount` and compare `wrapper.html()` with `toMatchSnapshot()`, as in `tests/packages/components/Item/Item.spec.browser.tsx`.

- A `snapshots(cases)` helper at the top runs the `it.each`, with the props every case needs (Icon's `name`).
- `describe('snapshots')` has one `describe` per prop or slot that changes the markup, in the order of the docs.

```ts
type Case = [
  name: string,
  options: { props?: Record<string, unknown>; slots?: Slots },
  expects?: string,
]

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(<Component>, { props, slots }).html()).toMatchSnapshot()
  })

describe('snapshots', () => {
  describe('size', () => {
    snapshots([
      ...<component>Sizes.map((size): Case => [size, { props: { size } }]),
      ['unknown', { props: { size: 'xxl' } }, 'falls back to md'],
    ])
  })
})
```

### Cases

Add a case for:

- **Every combination of the content props**, in a `content` describe: every subset, from none to all of them (Empty: none, icon, label, description, icon and label, icon and description, label and description, all three), plus empty strings. Even when no line couples them: the snapshots are the visual proof of each state, browsed in `/snapshots/<component>`.
- **Every value of each variant prop**: every variant, size and theme color. Map over the exported constants (`iconSizes`, `themeColors`) so a new value gets its case. Render only the nodes the prop changes, not the complete component: Empty's `size` cases have the icon, label and description, whose sizes it sets, and leave out the content, which it doesn't touch.
- **Colors:** a custom color token and a color that is not a token.
- **Each invalid value that falls back** (`unknown`). A case that a cast makes possible types its props as the component's `*Props` in the helper.
- **Each slot on the complete component**, in a `slots` describe, in the order of the docs: one case per slot that fills that slot with `slot('<name>')` from `@test/shared/slots` (a dashed box reading `<name> slot`, the same in every spec) on the complete component, with every other prop and slot filled. No case for the complete component alone: every slot case already shows it. So the snapshot shows what the slot replaces and where it lands: Card's `header` case shows the label and description gone, its `label` case the placeholder inside the h3. A `complete(slots)` helper in the spec builds the case: what makes the component complete differs per component, so it stays there, as data. Keep the case names literal (`['label', complete({ label: slot('label') })]`), not generated: the snapshots page orders cases by reading them from the spec. Not every combination of slots: unlike the content props, slots that don't affect each other add nothing together.
- **A slot with the prop it replaces**, only when the component chooses between them with a condition of its own (a `v-if` on the slot and a `v-else` with the prop, or `hasIcon = !slots.media && …`). Not when the prop is just the slot's fallback content (`<slot name="label">{{ item.label }}</slot>`): Vue already replaces it.

### Names

- Name a case only by what sets it apart inside its `describe`.
- No `with` and no articles: `xl` and `unknown` under `size`, `custom token` under `color`, `default and shortcut` under `slots`.

### `expects`

The optional third element: one line saying what that case's snapshot must show, so the whole casuistry reads in the spec without opening the `.snap`.

- **Write it** when the case shows something its name doesn't: the nodes that render or not, and the `role`, `aria-*`, `data-*` and fallbacks that set it apart (`shipping has aria-disabled="true"; payment has none because linear skips the disabled step`, `falls back to horizontal`).
- **Leave it out** when the name says it all, like the cases mapped from an exported constant (`horizontal`, `vertical`).
- **Only from the stored snapshot**, never from memory. A new case gets its `expects` after the user generates its snapshot. Update it when the snapshot changes.
- It is internal: the helper ignores it and the snapshots page does not show it.

### Updating

- `npx vitest run <path> --update` rewrites the `.snap`: read its diff before keeping it.
- Snapshots see the HTML, not the CSS: a token or style change does not fail them.

### The snapshots page

- In dev (`npm run dev`), `/snapshots/<component>` renders every stored case, one section per `describe`.
- When the default layout doesn't fit (it squeezes a `w-full` root to `w-40`), set `snapshots` in `docs/config/components/<component>.ts`:
  - `cases`: class of the container that holds a group's cases.
  - `preview`: class of each case's wrapper.
- Examples:
  - Stepper: `{ cases: 'flex flex-col gap-8', preview: 'w-xl' }`.
  - Full-width rows like Item and Empty, up to three per row: `{ cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3', preview: 'w-full' }`.

## 5. Behavior tests

### Structure

Inside `describe('behavior')`, group by the component's API, in the order of its docs. Leave out a `describe` with nothing of ours to test.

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

### `ui` and attrs

Every component has both.

- **`view<Component>`** (`viewButton`) returns the component with the props it receives and whatever else makes all its nodes render.
- **What the helpers check:** each `ui` key and the attrs reach only their node and override `id`, `role`, `aria-label`, `aria-labelledby`, `class`, `style` and `data-*`.
- **`kept`:** list what cannot be overridden, any attribute, matching `kept` in the docs:
  - `uiTests({ kept: { image: ['src', 'aria-hidden'] } })`
  - `attrsTests({ kept: ['role'] })`
  - An inner `Icon` keeps `iconAttrsExclude`: `kept: { icon: iconAttrsExclude }`.
- **`node`:** pass it to `attrsTests` when the attrs go to a node other than the root.
- **Nodes that need an interaction**, like Button's loading icon: their own `uiTests` with a view for that case (`viewPendingButton`) and `act`, an action named after it (`pressButton`) that receives the container, runs after rendering and waits until the node is there.
- So a component test checks only the default value it sets (`role` is `img` by default), never that it can be overridden.

### Conventions

- Selectors at the top: `const ROOT = '[data-ui="alert-root"]'`, `const CLOSE_BUTTON = '[data-ui="alert-close-button"]'`.
- Name the expose handle `expose`, typed with the component's `*Expose`.
- Name a test after the contract it protects (`does not move focus without finalFocus`), not after what the browser does.
- Wait with `await expect.poll(fn).toBe…` for what settles later, like a node leaving the DOM.
- Test a translated text by its key, not its translation: provide a made-up message with `provideLocale('en', { messages: { close: 'close-message' } })` and expect that. Translations are tested in `src/i18n`.
- Transitions and animations run at 0s (`tests/setup/browser.css`). When behavior depends on one, like focus while an exit fade makes the root inert, turn it back on for that `describe` with a `<style>` that targets the node by `data-ui`, added in `beforeAll` and removed in `afterAll`.

## 6. Running tests

### Who runs them

- **Claude doesn't run tests**: not the specs, not `--update`, not the break-it-on-purpose loop, not `npm run check`. Write the code and the tests, then stop and say what to run. Running them made each reply far too slow.
- Lint or typecheck only when the user asks.
- **Hand-over:** the branch checked out in `C:\APPS\ui` (the folder open in VS Code), with the changes uncommitted so the diffs show in Source Control. Not only in a worktree, and no commit until the user asks.

### How to run them

- Browser tests run in Playwright's Chromium: install it once with `npx playwright install chromium`.
- One file: `npx vitest run <path>`. Regenerate its snapshots: add `--update`.
- **Uppercase drive:** run from `C:\APPS\ui` in PowerShell. From `c:\APPS\ui` (lowercase, the Bash tool's default) vitest loads twice and every spec fails: unit specs with `Cannot read properties of undefined (reading 'config')` at `describe`, browser specs with ui-sdk `reading 'renders'`. These are not real regressions.

## 7. Break it on purpose

Done by the user, or by Claude only when asked.

1. For each test, break the line it protects: remove the condition, move the spread, skip the call.
2. Run the tests and confirm that test fails.
3. Restore the file.
4. A test that still passes protects nothing: fix it or delete it.
5. Report which breaks were caught.

When handing over, list for each test the line to break.

## 8. Probes

To learn how something behaves (which attributes ui-sdk keeps, where focus lands):

- Write a throwaway `probe.spec.browser.tsx`.
- `console.log` from the browser doesn't reach the terminal: collect lines and `throw new Error(lines.join('\n'))` at the end.
- Delete the probe and its `__snapshots__/probe.spec.browser.tsx.snap` when done.

## 9. Leave no trace

Experiments (break runs, probes) leave nothing in the repo.

- Restore every file you broke.
- Failure screenshots are off (`screenshotFailures: false` in `vitest.config.ts`). The only screenshots that belong are the showcase references (`light-desktop-chromium.png`, `dark-desktop-chromium.png`, …).
- Before reporting, check `git status --short --untracked-files=all` for new untracked files.

## 10. Components without tests

- **Stepper:** no tests for now, by the user's decision (2026-12-10). Don't write, recover or propose them, nor flag them as missing, until the user asks.
