---
name: component-tests
description: How to test a component of @nono/ui. Use whenever writing, reviewing or deciding what to test for a component in src/components, including its snapshot tests and its behavior tests, or when asked which tests a component needs.
---

# Test a component

## 1. The rule

Test the spec. A test checks what the component's spec says it does, whoever does it: our code, ui-sdk or any library the component is built on. Tests don't know or care which one; swapping ui-sdk's toggle for a button of our own must leave them passing only if the component still does what the spec says.

**Native, neither specified nor tested:** what the browser does by itself with the elements the component renders. A `<button>` activates with Enter and Space, Tab follows the DOM order, an `<input name>` submits with its form, a form reset restores the default value, Enter in an input submits its form. Not when the component makes a control out of another element: a radio made of a `<button>` checks with Space because the component makes it do so, so it is specified and tested.

**Everything else the component does is specified and tested**, including what a library does for it: a pointer press on a toggle that keeps focus in the input, a password hidden when its form submits, an icon press that focuses the field, a default it sets, a condition it checks, an order it relies on (`onClick: close` after the spread of `closeButton`), a prop it reads to choose behavior (`finalFocus`), what it emits and exposes.

**Tested elsewhere, not in each component:**

- `useUi`: how `ui` and attrs merge (later layers win, classes merge, styles combine, `on*`, `data-ui` and `data-slot` are dropped, `exclude`). It has its own tests.
- Another component's props: passing `variant` through `closeButton` to `Button` is not an Alert test; Button's spec and tests cover it.
- Vue itself: `defineModel` emits `update:<model>`.

**Which kind of test:**

| What shows it                     | Kind     | Examples                                                                                                                                                                                                                              |
| --------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The HTML for some props and slots | Snapshot | which nodes render, the classes of a variant or size, color variables, a slot's content, an invalid value falling back, the `role`, `aria-*` and `data-*` ui-sdk writes from a prop we pass (Separator's `orientation`, `decorative`) |
| An action, time or an API         | Behavior | events, `v-model`, expose, focus, keyboard, a pending state, a prop passed to ui-sdk that the HTML doesn't show (Button's `pendingAnnouncement`)                                                                                      |

Before writing a behavior test, say which scenario of the spec it covers. If none, the scenario is missing or the behavior is native: add the scenario, or don't write the test. Every scenario that is not a showcase has a behavior test. Snapshots go further: they are also the visual record of every state (see [Cases](#cases)).

## 2. Files and imports

One spec per component, in `tests/packages/components/<Component>/`. Input is the reference.

- **`<Component>.spec.browser.tsx`:** everything: the showcase cases and the behavior tests. No separate showcases file.
- **`__snapshots__/<Component>.spec.browser.tsx.snap`:** written by the showcases.
- **Imports:**
  - The component and its constants from `@nono/ui`, like an external consumer.
  - `snapshotShowcases` from `@test/shared/snapshots`, and the `Showcase` type from `@test/shared/showcases`.
  - `render` from `vitest-browser-vue`, `userEvent` and `page` from `vitest/browser`.
  - `uiTests` and `attrsTests` from `@test/shared/ui`.
  - `slot` or `slotDot` from `@test/shared/slots`, the placeholders for slots.

Every component with tests uses this layout. A new component gets it from the start.

## 3. Structure

Two blocks under the component, in this order: `showcases` and `behaviors`. No `describe` inside either of them.

```ts
import { snapshotShowcases } from '@test/shared/snapshots'

describe('<Component>', () => {
  describe('showcases', () => {
    snapshotShowcases(<Component>, [
      // Base
      ['every <component>', { props: { ... } }],
      ...
    ])
  })

  describe('behaviors', () => {
    // Ui
    uiTests({ ... })
    // Attrs
    attrsTests({ ... })
    // Prop modelValue
    it('emits update:modelValue as the text changes', async () => { ... })
  })
})
```

- **No anatomy tests:** what a component's own `anatomy.ts` does (Icon's `role` and `aria-hidden` from its name, Chip's `show`) is tested through the rendered component, as a showcase when the HTML shows it or as a behavior, never through its parts (`partAttrs`, `partState`).
- **The snapshots page** imports the spec itself: in the docs, `vitest` and `vitest/browser` resolve to a stub (`docs/snapshots/vitest.ts`) whose `describe` runs and whose tests don't, and `snapshotShowcases` only registers the cases. So keep module-level code free of test calls: everything that runs a test goes inside an `it`.

## 4. Showcases

### The case

One flat list of `[title, config]`, passed to `snapshotShowcases` inside `describe('showcases')`:

```ts
snapshotShowcases(Input, [
  // Variant
  ...inputVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { defaultValue: 'Design systems', variant } },
  ]),
  ['with variant unknown', { props: { defaultValue: 'Design systems', variant: 'ghost' } }],
  // FormField
  ['in formField size', { wrap: formField({ size: 'xl' }) }],
])
```

- **`config`:** `props`, `slots`, and `wrap`, a function that receives the rendered component and places it in TSX inside a parent it reads, like a `FormField` (`(input) => <FormField label="Website">{input}</FormField>`).
- **`until`:** a condition on the rendered element that the snapshot waits for, when the state comes later than `flushPromises` (Avatar's image loaded or broken: `until: status('loaded')`).
- **`act`:** an action on the rendered element after mounting, for a state only an interaction reaches (Button pending from the promise its `onClick` returns: `act: press`). The snapshots page runs it too once the case mounts.
- **`snapshotShowcases`** mounts each case attached to `document.body` and waits with `flushPromises`, because ui-sdk sets some state after mounting (Input's clear button only shows once the group knows it has text). Then it compares `html()` with the snapshot.
- **Sections:** a `// Section` comment above each group, named and ordered like the spec requirement it shows: `// Base`, then `// Prop value`, `// Prop variant`, `// Prop color`, `// Prop size`…, `// Slot label`…, `// Context FormField`.
- **Combinations get their own section**, after the prop's unknown value: `// Prop size and variant card`, then `// Prop size and variant table`. The snapshots page starts a new titled group at each section; in the spec they stay in the prop's requirement.
- **Each entry is a literal case or an `...exportedConstant.map(`**: the snapshots page reads the sections from the source, and a local constant or a `flatMap` leaves the whole page without groups.
- **Shared data** at the top of the file: the `wrap` helpers (Input's `formField(props)`) and the props several cases share (`complete`).

### Cases

Add a case for:

- **The default:** `every <component>`, the case of the spec's `Base` requirement: the component with no props, or only the ones it can't render without (Icon's `name`, Kbd's `shortcut`).
- **Each prop that renders a node**, alone, plus its empty value when that hides the node (`with label`, `with label empty`). No combinations of props whose nodes don't depend on each other: Empty's icon, label and description each get one case, not icon+label, icon+description… Props whose nodes share a node and are laid out together get one case together too (Switch's `with label and description`).
- **Every value of each variant prop:** map over the exported constants (`inputSizes`, `themeColors`) so a new value gets its case. Give it the props that show its effect: Input's `size` cases have the icons and clear button, whose size it sets; Item's and Empty's have icon, label and description.
- **Every combination of two variant props whose classes depend on both** (a `compoundVariants` entry, like RadioGroup's padding by `size` and `variant`): one case each, `with size xs and variant card`, in the section of the first prop of the title. Not the pairs that don't affect each other, like `color` and `size`.
- **Colors:** a custom color token and a color that is not a token.
- **Each invalid value that falls back** (`with size unknown`).
- **Each state prop** (`disabled`, `readOnly`, `required`): one case, with what it shows, whoever applies it.
- **Each condition of ours:** a branch the component chooses (Input's clear button with text, empty, disabled and read-only).
- **Each slot, once**: its scenario says `with or without <prop>`. When the component decides with a condition of its own whether the slot's area renders (`hasLeading = icon || slots.leading`), give the slot without the prop, so the case protects that condition.
- **Slot cases show a complete component**: a `complete` const at the top with the props that make sense together (Item's `{ icon, label, description }`), so the slot is seen in place. Only the slot under test: no actions slot in the label slot case.
- **A slot alone** only when it protects a condition: Item's `with default slot alone` is the only case where the content node renders because of the default slot (`hasContent = … || hasDefault`).
- **Placeholders:** `slot('<name>')`, a dashed box with "<name> slot"; `slot(name, className, text)` shapes it like what it stands for (Chip's content: `slot('', 'rounded-full', 's')`). `slotDot('<name>')`, a 12px dashed square, where a wide placeholder would hide the layout. `slot` draws its outline inside, so an `overflow-hidden` parent (`line-clamp`) doesn't clip it.
- **Inside a FormField**, for components that read it: what the component takes from the field, each with its own value winning (`in formField size` and `in formField size with own size`), plus the field states that change how it looks (invalid, disabled). The same for any other parent the component reads.
- Not what belongs to another component (FormField's orientation, what `Children` renders for an `as` component): its own spec covers it.
- **No redundant cases:** before adding one, name the fact of the spec it shows. If another case already shows it as its subject, drop it. A case about something else doesn't count, even when it shows the fact in passing (the `complete` props of a variant case): change that case and the fact is no longer covered. `as li` and `as article` go through the same line, so keep one; the alignment of Item's media depends only on the description, so a media-slot case without description adds nothing to `with icon and label`.
- **A showcase that shows odd behavior** (an invalid value handled unlike a similar one) is a question for the user, not a change to `src/`: Icon's non-token color turned primary while a blank one inherited the text color, and the user chose to make both inherit.

### Titles

- `with <prop>` or `with <prop> <value>`: `with clearable`, `with variant soft`, `with color custom token`.
- `in <parent> …` for the cases in a `wrap`: `in formField size`.
- Several props: `with clearable and trailingIcon`.

### The spec

Every component with showcases has a spec, `openspec/specs/components/<component>/spec.md` (kebab case), and its cases have no expectations of their own: their facts are the `THEN` and `AND` lines of the spec's scenarios. Each case's title is a `#### Scenario:` of the spec, in the same order, with one requirement per `// Section`. Write or change the scenario first, then the case. No test checks the spec: keep both in step by hand. Its requirements follow the sections of `openspec/config.yaml` (`Base`, `Prop <name>`, `Emit <name>`, `Slot <name>`, `Expose <name>`, `Context <Parent>`, `Behavior <topic>`): each scenario about how it looks is a showcase, and each of the rest has its behavior test. There is no `Anatomy` requirement: what an `anatomy.ts` does goes in `Base`, in the requirement of the prop that drives it or in a `Behavior` one (`Behavior announcements`…), as what the component does.

The `THEN` and `AND` lines are short facts the case shows, so the spec reads as a table without opening the `.snap`.

- **Plain words followed by the Tailwind utilities that give it**, never px, as `openspec/config.yaml` says: ``it has a light shadow (`shadow-xs`)``, `there is no clear button`.
- **Attributes with meaning in parentheses**: ``it is marked as filled (`data-filled`)``, ``it shows as invalid (`aria-invalid="true"`)``. Theme tokens too (`--input-color-text`).
- **Same axes for the values of a prop**, so they compare in a column: each variant says its border, background and shadow.
- **A prop that only goes through** says what it shows, never which library takes it.
- **A fact shared by every case goes in `default` once**: Input's focus border and ring.
- **Never twice:** a fact another case already states is not repeated. The label slot case says the slot content shows in the label, not the label's weight, which `with label` already states.
- **Slot cases: one fact**, where the slot content goes: `the slot content shows in place of the icon, without the tile`.
- **Only where it applies:** a state that needs the element to be pressable or focusable goes in the case that makes it so. Bubble is a `div` by default, so its focus ring and pressable hover are in `with as button`, not in `default`. Pressable is an enabled link or button; interactive is anything not disabled or pending.
- **Only from the stored snapshot**: generate it, read it, then write or fix the scenario.
- The snapshots page does not show it.

### Updating

- `npx vitest run <path> --update` rewrites the `.snap`: read its diff before keeping it. Claude runs it after changing a case or the component, then checks the spec's scenarios.
- When cases are renamed or removed, delete the `.snap` before `--update` so no stale entry stays.
- Snapshots see the HTML, not the CSS: a token or style change does not fail them.

### The snapshots page

- In dev (`npm run dev`), `/snapshots/<component>` mounts every case of the showcases file live, in its order: focus, hover and typing work. Components without a showcases file still render their stored `.snap`.
- Saving a `.snap`, a spec or a showcases file reloads the page.
- When the default layout doesn't fit (it squeezes a `w-full` root to `w-40`), set `snapshots` in `docs/config/components/<component>.ts`:
  - `cases`: class of the container that holds the cases.
  - `preview`: class of each case's wrapper.
- Examples:
  - Stepper: `{ cases: 'flex flex-col gap-8', preview: 'w-xl' }`.
  - Wide components like Item, Card and Empty, two per row: `{ cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2', preview: 'w-full' }`.
  - Narrower full-width rows like Input, up to three per row: `{ cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3', preview: 'w-full' }`.
- To try something by hand, like a slot wider than an icon, use the playground (`docs/playground/Playground.vue`, `/playground`), not a showcase.

## 5. Behaviors

### Structure

Flat `it`s inside `describe('behaviors')`, in this order: `uiTests`, `attrsTests`, `reactivityTests`, then one `it` per scenario of the spec that is not a showcase, in the order of the spec.

Group them with a `// Section` comment, like the showcases: `// Ui`, `// Attrs`, `// Reactivity`, then one per requirement of the spec they test, named after it and in its order (`// Prop modelValue`, `// Emit valueChange`, `// Behavior keyboard`).

### `ui` and attrs

Every component has both. They are contracts checked with probes, not states to look at, so they belong here and not in the showcases.

- **`view<Component>`** (`viewInput`) returns the component with the props it receives and whatever else makes all its nodes render.
- **What the helpers check:** each `ui` key and the attrs reach only their node and override `id`, `role`, `aria-label`, `aria-labelledby`, `class`, `style` and `data-*`. A kept attribute reaches no node at all, so one a library takes as a prop and writes on another node fails too.
- **`kept`:** list what cannot be overridden, any attribute, matching `kept` in the docs:
  - `uiTests({ kept: { image: ['src', 'aria-hidden'] } })`
  - `attrsTests({ kept: ['role'] })`
  - An inner `Icon` keeps `iconAttrsExclude`: `kept: { icon: iconAttrsExclude }`.
- **`node`:** pass it to `attrsTests` when the attrs go to a node other than the root. Attrs go to one node, `class` and `style` included; the others are styled through `ui` (Input's attrs reach the `<input>`, its group takes `ui.root`).
- **Nodes that show later**, like Input's clear button or Button's loading icon: pass `act`, an action that receives the container, runs after rendering and waits until the node is there (`showClear`, `pressButton`).
- So a component test checks only the default value it sets (`role` is `img` by default), never that it can be overridden.

### Reactivity

Following a prop that changes after mounting is what every component does, so the spec never states it and no `it` checks it by hand. `reactivityTests` covers it where Vue alone does not guarantee it, which no snapshot sees because each case mounts with its final props.

- **List a prop when it reaches the DOM through code of ours that runs outside a `computed`:** the anatomy's `sync` (ButtonGroup's `orientation`, Chip's `show`, Time's `datetime`), a `provide` (ButtonGroup's `size` for its buttons) or a composable that takes a getter (Kbd's `shortcut` through `useShortcutHint`). Leave out props that a `computed` in the `.vue` reads directly.
- **`changes`:** each prop with two values whose HTML differs: `reactivityTests({ render: viewChip, changes: { show: [true, false] } })`. The helper mounts with the first, changes it to the second and expects the same HTML as a fresh mount with the second.
- A value the component reads from a provider of another module (the locale of the app) is tested once where that provider lives (`provideLocale`), not in each component.

### Conventions

- Selectors at the top: `const INPUT = '[data-ui="input-input"]'`, `const CLEAR = '[data-ui="input-clear"]'`.
- Name the expose handle `expose`, typed with the component's `*Expose`.
- Name a test after the contract it protects (`emits update:modelValue as the text changes`), not after what the browser does.
- Wait with `await expect.poll(fn).toBe…` for what settles later, like a node leaving the DOM.
- Test a translated text by its key, not its translation: provide a made-up message with `provideLocale('en', { messages: { clear: 'clear-message' } })` and expect that. Translations are tested in `src/i18n`.
- Transitions and animations run at 0s (`tests/setup/browser.css`). When behavior depends on one, like focus while an exit fade makes the root inert, turn it back on for that test with a `<style>` that targets the node by `data-ui`, added in `beforeAll` and removed in `afterAll`.

## 6. Running tests

### Who runs them

- **Claude doesn't run tests**: not the specs, not the break-it-on-purpose loop, not `npm run check`. Write the code and the tests, then stop and say what to run. Running them made each reply far too slow.
- **Except `--update`**: Claude regenerates a spec's snapshots itself, reads the `.snap` and writes the spec's scenarios.
- Lint or typecheck only when the user asks.
- **Hand-over:** the branch checked out in `C:\APPS\ui` (the folder open in VS Code), with the changes uncommitted so the diffs show in Source Control. Not only in a worktree, and no commit until the user asks.

### How to run them

- Browser tests run in Playwright's Chromium: install it once with `npx playwright install chromium`.
- One file: `npx vitest run <path>`. Regenerate its snapshots: add `--update`.
- **Uppercase drive:** run from `C:\APPS\ui` in PowerShell. From `c:\APPS\ui` (lowercase, the Bash tool's default) vitest loads twice and every spec fails: unit specs with `Cannot read properties of undefined (reading 'config')` at `describe`, browser specs with ui-sdk `reading 'renders'`. These are not real regressions.

## 7. Break it on purpose

Done by the user, or by Claude only when asked.

1. For each test, break what makes its scenario true: remove the condition, move the spread, skip the call, or, when a library provides it, swap the part that does it (a plain `<button>` for the library's toggle) or drop the prop that turns it on.
2. Run the tests and confirm that test fails.
3. Restore the file.
4. A test that still passes checks nothing: fix it so it fails when the scenario stops being true.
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
