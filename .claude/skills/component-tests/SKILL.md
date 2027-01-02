---
name: component-tests
description: How to test a component of @nono/ui. Use whenever writing, reviewing or deciding what to test for a component in src/components, or when asked which tests a component needs.
---

# Test a component

## 1. The rule

Each behavior is tested once, where it lives. A test checks what our code does: if only a change in ui-sdk can break it, it is not our test.

| What                                                              | Where                                 | How much                     |
| ----------------------------------------------------------------- | ------------------------------------- | ---------------------------- |
| A prop, emit or exposed member the component only hands to ui-sdk | `<Component>.spec.browser.tsx`        | That it is handed over, once |
| What the `.vue` does                                              | `<Component>.spec.browser.tsx`        | Every scenario               |
| What its own `anatomy.ts` does                                    | `<Component>.anatomy.spec.browser.ts` | Every scenario               |
| How it looks                                                      | `<Component>.spec.browser.tsx`        | Every line                   |

**Handed to ui-sdk:** check what its component receives, not what it does with it. `disabled` reaches ui-sdk's `Button`; the `disabled` attribute, the tab order and the presses it ignores are ui-sdk's.

**What the `.vue` does:** what renders and when, slots, fallbacks, contexts, a default it sets, a value it changes before passing it on (`initialFocus` `none` as `auto`), an order it relies on (`onClick: close` after the spread of `closeButton`), a prop it reads to choose behavior, and what it renders or styles from ui-sdk's state (the spinner while pending).

**Its own `anatomy.ts`:** the roles, `aria-*`, state, keyboard and focus it gives. No one else tests them, so they are tested in full, on the primitive alone. The spec test then treats it like ui-sdk: each prop reaches its part, once. What the anatomy takes from ui-sdk (`createRovingFocus`) follows the same rule: test which steps can be reached, not every arrow key.

**Native, neither specified nor tested:** what the browser does by itself with the elements the component renders. A `<button>` activates with Enter and Space, Tab follows the DOM order, an `<input name>` submits with its form, a form reset restores the default value, Enter in an input submits its form. Not when our anatomy makes a control out of another element: a radio made of a `<button>` checks with Space because the anatomy makes it do so, so it is specified and tested.

**Tested elsewhere, not in each component:**

- `useUi`: how `ui` and attrs merge (later layers win, classes merge, styles combine, `on*`, `data-ui` and `data-slot` are dropped, `exclude`). It has its own tests.
- Another component's props: passing `variant` through `closeButton` to `Button` is not an Alert test; Button's spec covers it. Check that the inner component is ours and receives them (`received(CLOSE, Button)`), not what it does with them.
- Vue itself: `defineModel` emits `update:<model>`.

Before writing a test, say which scenario of the spec it covers. If none, the scenario is missing or the behavior is native: add the scenario, or don't write the test. Every scenario has a test.

## 2. Files and imports

Up to two files per component, in `tests/packages/components/<Component>/`:

- `<Component>.spec.browser.tsx`: the component. Button is the reference; the ones written before it still test what ui-sdk does, and change when their component is reviewed.
- `<Component>.anatomy.spec.browser.ts`: its `anatomy.ts`, only when it gives something (a role, an attribute, state, keys). One whose slots are all empty (`slot({})`) has none.

What goes in them:

- **Imports:**
  - The component, its constants and types from `@nono/ui`, like an external consumer.
  - The ui-sdk component from its own module (`import { Button as ButtonRoot } from '@ui-sdk/vue/button'`), and our own parts from `@/components/<Component>/anatomy`, to check what they receive.
  - `received(selector, Component)` from `@test/shared/received`, for a part of ui-sdk or the anatomy and for an inner component of ours, and `handed` and `emitted` from the same file, for what a ui-sdk part gives to us (see **Handed to ui-sdk or to the anatomy**).
  - In the anatomy test, the primitive (`stepper`) from `@/components/<Component>/anatomy`, and `mount`, `checkDirection` and `checkServer` from `@ui-sdk/core/testing`.
  - `render` from `vitest-browser-vue`, `userEvent` and `page` from `vitest/browser`.
  - `uiTest` and `attrsTest` from `@test/shared/ui`, `reactivityTests` from `@test/shared/reactivity`.
  - DOM helpers from `@test/shared/dom`: `one` and `all` query the whole document (a node may render outside the container), `focused(selector)` tells whether that node has focus, `announced()` reads the polite live regions.
  - Colors from `@test/shared/colors`: `expectTokens(root, prefix, token)` checks that `--<prefix>-color`, its `-foreground` and its `-text` give the same colors as the token's, `expectFill(root, prefix, token)` only the fill. Both compare resolved colors, never a value of the theme. `customTokens` is the style of a parent that defines `--custom`.
  - The look from `@test/shared/styles`: `expectStyle(selector, styles)`, with `spacing(steps)`, `radius(size)`, `shadow(size)`, `text(size)`, `weight(name)`, `leading(name)`, `font(name)`, `headingTransform`, `color(name)` and `alpha(variable, percentage)` to write its values, `expectCenteredRow(container, nodes)`, `expectSquare(selector)`, `expectFitWidth(selector)`, `expectFullWidth(selector)`, `expectSameSize(selector, other)`, `expectCovers(selector, other)`, `topmostAt(selector)` and `boxOf(selector)`, its place and size on the page (see **How it looks**).
  - States from `@test/shared/states`: `forceStates()` and `setMotion(value)` (see **How it looks**).
  - Comparisons from `@test/shared/looks`: `look(element)` (its `class` and `style`), `buttonLook(props)`, `iconMarkup(name)` and `kbdText(shortcut)`, to compare a component with another render of it (a Button in a group with one alone). Not for an inner component: that is `received`.
- A helper two specs need goes in `tests/shared/`, one file per topic, never copied.

## 3. Structure

One `describe` per requirement of the spec, named after it and in its order, then one `describe` per scenario, named like it, with its `it`s inside.

```tsx
describe('<Component>', () => {
  describe('Base', () => {
    describe('every <component>', () => {
      beforeEach(async () => {
        await render(<Component>, { props: { ... } })
      })

      it('the root is a … (`…`)', () => { ... })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => { ... })
    describe('with label empty', () => { ... })
  })
})
```

- **The scenario sets up, the `it`s check:** the `beforeEach` of a scenario renders and acts (its `WHEN`); each `THEN` or `AND` line is an `it` named like it, or one `it` when they are one fact.
- **Values of one scenario** (`true` or not given, empty or not given) are one `it.each`, its title ending in `%s`.
- **A spy per scenario:** a `vi.fn()` declared in the `describe` and cleared in its `beforeEach`.
- **The anatomy test** mounts the primitive without Vue (see **The anatomy**), with one `describe` per requirement and scenario of the anatomy spec, like the spec test does with its own.

## 4. The spec

Every component with tests has a spec, `openspec/specs/components/<component>/spec.md` (kebab case). Its requirements follow the sections of `openspec/config.yaml` (`Base`, `Prop <name>`, `Attrs`, `Emit <name>`, `Slot <name>`, `Expose <name>`, `Context <Parent>`, `Behavior <topic>`). A component with its own `anatomy.ts` that gives something has a second spec, `openspec/specs/components/<component>/anatomy/spec.md`, for what the anatomy does: first the anatomy as a whole (`Prop`, `Emit`, `Expose`, `Behavior`), then one `Part <name>` per part that gives something, with its fixed attributes, props and interactions, and no `Base`; one built on ui-sdk alone has none. Write or change the scenario first, then the test. No test reads the spec: keep both in step by hand.

### Where a fact goes

- **Every fact in one requirement only**, as `openspec/config.yaml` says.
- **What a prop changes goes in that prop's requirement,** even when it shows through an emit or a slot. The emit or slot requirement says what it carries in general, and its scenario checks that shape; the value a prop or a situation gives goes in that one's scenario. `Slot default` says it receives `disabled`; `Prop disabled` says it receives `true`.
- **A prop that only tunes another goes in that one's requirement:** `loadingIcon` and `pendingAnnouncement` only act while `onConfirm` is pending, so they are scenarios of `Prop onConfirm`.
- **Every value a prop takes that behaves differently in our code gets a scenario**, not only the default; one only handed to ui-sdk has one scenario, whatever its values. Each requirement sentence needs one; a sentence with no scenario is untested.
- **A value that goes against the component's pattern** is a question for the user: AlertDialog dropped `initialFocus` `none` from its type and treats it as `auto`, since an alert dialog always takes focus.

### How facts read

The `THEN` and `AND` lines are short facts the test checks.

- **One concept per `THEN` or `AND` line.** Never mix what the component is (element, attributes, role, behavior) with how it looks. What it is comes first, then how it looks.
- **A role only when the component writes it**, not the implicit one of its element.
- **Plain words followed by the Tailwind utilities that give it**, never px, as `openspec/config.yaml` says: ``it has a light shadow (`shadow-xs`)``, `there is no clear button`.
- **Attributes with meaning in parentheses**: ``it is marked as filled (`data-filled`)``, ``it shows as invalid (`aria-invalid="true"`)``. Theme tokens too (`--input-color-text`).
- **Same axes for the values of a prop**, so they compare: each variant says its border, background and shadow.
- **A prop that only goes through** says which ui-sdk component receives it (``ui-sdk's `Button` receives it``), never what ui-sdk does with it. One that goes to our own `anatomy.ts` says which part receives it, and the anatomy spec says what it does.
- **Never twice:** a fact another scenario already states is not repeated.
- **Only where it applies:** a state that needs the element to be pressable or focusable goes in the scenario that makes it so.
- **From what the component does**, not from memory: when a test fails because the scenario was wrong (the dialog renders in place, not at the end of the page), fix the scenario and say so.

## 5. Tests

### `ui` and attrs

Every component has both. They are contracts checked with probes. In the spec they are the requirements `Prop ui`, with one line per node, and `Attrs`. Tooltip is the reference: the components without them still use `uiTests` and `attrsTests`, which are deprecated, and change when they are reviewed.

- **`view<Component>`** (`viewAvatar`) returns the component with the props it receives and whatever else makes all its nodes render.
- **`uiTest`:** one test per node. Its function gives a sample (`id`, `aria-label`, `class`, `style`, `data-*`), the attributes with a value the node already has and everything it excludes: all of them reach that node and no other, over its own, but the excluded ones. It stands for every attribute, so do not test others one by one. `nodes` has each node with what it excludes, an attribute by its name or a component for all its props.
  - `uiTest({ name: 'tooltip', nodes: { content: ['id', 'role'], shortcut: [Kbd], arrow: [] }, states: { content: TooltipContent, shortcut: TooltipShortcut, arrow: TooltipArrow }, render })`
  - `states` has each function that receives the `state` of a ui-sdk part, with that part: one more test per function checks that it is that very object. A function that receives something our component builds (the `item` and `index` of a tab) is not there: it gets a test of its own, with the whole value.
- **`attrsTest`:** the same for the attrs, which have one node: `node`, the root unless it says another, and `exclude`, written like in `nodes`. A native attribute that is a prop of the component and that the node has goes in `exclude` too, like the tooltip's `type`. It also checks that what the node's `ui` gives wins over the attrs, which fails without `inheritAttrs: false`: pass `ui: false` when the node has no function in `ui`, like the tooltip's trigger.
  - `attrsTest({ name: 'tooltip', node: 'trigger', exclude: ['type'], ui: false, listeners: true, render })`
- **What a node excludes** is what `ui` or the attrs cannot override, matching `kept` in the docs. Our `useUi` puts ui-sdk's attributes in the base layer, so `ui` overrides them unless the node's `exclude` lists them: AlertDialog keeps the dialog's `role` and the label and description `id` there, so it stays an `alertdialog` named and described by them. An inner `Icon` keeps `iconAttrsExclude`.
- **`listeners`:** pass `listeners: true` to `attrsTest` when the component merges the attrs with the ones ui-sdk gives the node (`mergeProps`). It checks that a listener given to the component is added to the node's own, not put in its place, which a spread would do.
- **Nodes that show later**, like a loading icon: pass `act` (`uiTests` only; `uiTest` gets it with the first component that needs it), an action that receives the container, runs after rendering and waits until the node is there (`pressConfirm`).

### Handed to ui-sdk or to the anatomy

`received(selector, Part)` returns the `{ props, attrs }` that the `Part` rendering that node, or the closest one around it, has received. `props` only has the ones `Part` declares, and the rest lands in `attrs`: expect each value where it belongs, so a prop that ui-sdk renames or drops makes the test fail.

```tsx
it("ui-sdk's Button receives it", async () => {
  await render(Button, { props: { disabled: true } })
  expect(received(ROOT, ButtonRoot)).toMatchObject({ props: { disabled: true } })
})
```

- **One value per prop**, different from its default. Not each value of the prop, nor what each one does.
- **A default of ours** is one more `it`, without the prop (`pendingAnnouncement` is `''`, not ui-sdk's default).
- **An emit** is not among those props: `emitted(selector, Part, event)` makes `Part` emit it with a new symbol for each value that `Part` declares in its `emits`, and returns them. Check that ours arrives once with them, so that a fixed `true` or a copy fails:
  - `const values = emitted(CONTENT, TooltipRoot, 'openChange')`
  - `expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(...values)`
- **A slot that receives the `state` or the `props` of a ui-sdk part:** `await handed(selector, Part)` returns the `{ state, props }` that `Part` gives us in its `render` slot. The slot gets them as they are, never a copy: check with `toBe` that they are those very objects. Not with `toEqual`: the `state` is a Proxy with no visible keys, so any two are equal. Name its keys in parentheses in the spec and the test: `the slot receives the state of ui-sdk's trigger (open)`.
  - `const { state } = await handed(TRIGGER, TooltipTrigger)`
  - `expect(slotProps.at(-1)!.state).toBe(state)`
- **A value our component adds** to a slot or a `ui` function goes next to the `state` (`{ state, index }`), never inside, and is tested in full, in a test of its own.
- **An exposed member** is the controller's own function (`focus: controller.focus`, not a function that calls it): check that it is the same one as in the `controller` that `Part` received, with one `it.each` over the methods. Do not call it.
- **Never mock** ui-sdk: the rest of the test needs the real one.

### The anatomy

`mount(primitive, options, markup)` from `@ui-sdk/core/testing` renders the primitive's slots from markup, without Vue: each tag is a slot and its attributes are the slot's props.

```ts
const markup = `<root><list><item value="a"><trigger>A</trigger></item>…</list></root>`

let view: ReturnType<typeof mount<typeof stepper>>

beforeEach(async () => {
  view = mount(stepper, { steps, linear: true }, markup)
  await view.click(view.part('trigger', 'd')!)
})

afterEach(() => {
  view.unmount()
})

it('the current step does not change', () => {
  expect(view.state.value).toBe('a')
})
```

- **Act** with `view.click`, `view.keys('Tab', 'ArrowRight')`, `view.type` or `view.api`, and wait with `view.settle()` for what comes later, like an announcement.
- **Check** the attributes of `view.root` and `view.part(slot, key)`, and `view.state`, `view.changes` (each with its `reason`) and `view.announced`. Not `partAttrs`, `partState` or `partPresent`: `mount` already covers them.
- **`checkDirection`** when it has horizontal arrow keys: they swap right to left.
- **`checkServer`** when its `state`, `attrs` or `present` compute something that could differ on the server: a date, a random value, a browser global.
- **`checkPattern`** only when the anatomy is one of its patterns (`tabs`, `radio-group`, `menu`…), never on a ui-sdk component.
- **Not here, but in the spec test:** the element of each part (`ol`, `li`), which `createParts` gives and `mount` doesn't use, and reactivity, since `mount` can't change the options.
- **A disabled item may take focus:** with `createRovingFocus`, the arrows reach the ones its `disabled` marks, on purpose.

### Reactivity

Following a prop that changes after mounting is what every component does, so the spec never states it. `reactivityTests` covers it where Vue alone does not guarantee it.

- **List a prop when it reaches the DOM through code of ours that runs outside a `computed`:** the anatomy's `sync`, a `provide` or a composable that takes a getter (Kbd's `shortcut` through `useShortcutHint`). Leave out props that a `computed` in the `.vue` reads directly.
- **`changes`:** each prop with two values whose HTML differs: `reactivityTests({ render: viewChip, changes: { show: [true, false] } })`.
- A value the component reads from a provider of another module (the locale) is tested once where that provider lives, not in each component.

### How it looks

The spec says how the component looks and the spec test checks it, line by line. Button is the reference; the components whose spec test has no lines about the look get them when they are reviewed again.

**Every line about the look has an `it`:**

- **CSS, not classes:** check the property and the value the browser applies, whatever class gives them. A class can be there and another style override it.
- **`toHaveStyle`** for a plain value: `expect(one(ROOT)).toHaveStyle({ cursor: 'pointer' })`, `{ whiteSpace: 'nowrap' }`, `{ opacity: '0.5' }`. No color is `rgba(0, 0, 0, 0)`.
- **`expectStyle`** for a value `toHaveStyle` can't resolve, a variable or a percentage: `expectStyle(ROOT, { borderRadius: radius('md') })` for `rounded-md`, `{ paddingInline: spacing(4) }` for `px-4`, `{ backgroundColor: alpha('--button-color', 90) }` for `bg-(--button-color)/90`. Never write the px or the color a variable gives: they follow the theme of the tests (`tests/setup/browser.css`).
- **No helper per property:** write one only for what has to be computed or measured. What the theme defines gets a function that gives its value (`radius('md')`, `color('foreground')`), and a variable of the component is written as it is (`var(--button-color-text)`).
- **The test sets the state** its line names before checking: `data-force` and `forceStates()` for hover, focus and press, a prop, a click. Tests run with reduced motion: `setMotion('no-preference')` turns it on until the test ends.
- **A utility for a descendant** (`[&_svg]:size-4`) is checked on the descendant.
- **A pseudo-element** is checked with `expectStyle` too, its selector ending in `::before`, `::after` or `::placeholder`: ``expectStyle(`${ROOT}::after`, { inset: spacing(1) })``.
- **`dark:`** needs one test in light and one in dark, with `data-color-scheme` on the root element. Without `dark:` in its utilities, a line is tested in one scheme only.
- **Colors:** each `with color <token>` with `expectTokens`.
- **A position that a single property gives** is read: `toHaveStyle({ justifyContent: 'flex-end' })`. **One that several give**, like a label centered over a line that a margin pulls back, is measured: `expectCenteredRow` in a box wider than its content, `expectSquare`, or `boxOf(LABEL).left` against `boxOf(ROOT).left`. The nodes must leave some space, or it always passes.
- **A node as wide as its content** (`w-fit`) is checked with `expectFitWidth(ROOT)`, which puts it in a column: only a container that stretches it shows the difference. **One as wide as its container** (`w-full`) is checked with `expectFullWidth(ROOT)`, in a column that does not stretch it.
- **A node that fills its box** is compared with it: `expectSameSize(ICON, LEADING)`, at a size where the two differ if it does not fill it. An `Icon` is as big as a `md` box on its own, so use `xl`.
- **A node on top of another** needs two checks: `expectCovers(PING, ROOT)`, that both take the same place, and `topmostAt(ROOT)`, which one is in front.
- **Something looks wrong and every test passes:** the spec lacks a line. Add it with its test, then fix the component.

**The rest of the spec test:** elements, roles, `aria-*`, `data-*`, what renders and where, events, keyboard, focus, fallbacks of unknown values, reactivity, `ui` and attrs:

- **An unknown value** (`variant`, `size`) looks like the default: compare the `innerHTML` of both renders.
- **An unknown color** is the exception: one `it.each([undefined, '', '#db2777', 'missing'])` that checks the fill with `expectFill(root, prefix, <default>)`. Not the `innerHTML`: only the browser knows that the theme has no `--missing`, so its HTML differs from the default's.
- **Transitions and animations:** `toHaveStyle` with `transitionProperty` or `animationName`; not the duration, since the tests run them at 0s.
- **Attributes:** `toHaveAttribute`, and `toHaveAccessibleName` or `toHaveAccessibleDescription` for what names the node.
- **An inner component of ours** (Button, Icon) is checked with `received`: that it is that component, and the props and attrs it gets from this one, `expect(received(CLOSE, Button)).toMatchObject({ props: { icon: 'x' }, attrs: { 'aria-label': 'close-message' } })`. An event is checked by making it happen. What it does with them is in its own spec.
- **Order and nesting:** `nextElementSibling`, `children` and `toContainElement`.
- **Layout that classes don't prove** (centered in a box, covering it): compare `getBoundingClientRect()`.
- **The top layer:** `closest(':popover-open')`, since ui-sdk may show a host around the node.

### Conventions

- Selectors at the top: `const DIALOG = '[data-ui="alert-dialog-content"]'`.
- Name the expose handle `expose`: `const expose = ref<InstanceType<typeof AlertDialog>>()`.
- Name a test after the `THEN` it checks, not after what the browser does.
- **Waiting:** `await expect.poll(fn)` for what settles later: a node leaving the DOM, focus, an announcement (`{ timeout: 3000 }`), what ui-sdk does after a paint (the inert page). Poll a function that queries again each time (`focused(CANCEL)`), never a node read once, which may not exist yet.
- **Proving something does not happen:** wait for what would have happened first (`dismissAttempt` emitted), or a short `setTimeout` (100 ms) before checking, so the test does not pass only because it looked too soon.
- **A disabled element:** `userEvent.click(element, { force: true })`. Playwright waits for an element to be enabled before clicking, and the `actionTimeout` (5 s) fails the test instead of hanging the run.
- **A shortcut with `mod`:** `userEvent.keyboard('{ControlOrMeta>}{Shift>}d{/Shift}{/ControlOrMeta}')`, Command on Apple and Control elsewhere. A formatted shortcut compares with what a Kbd shows (`kbdText`).
- **Slot props:** the slot pushes what it receives to an array declared in the `describe`, and the `it` checks its last value.
- **A promise you settle:** `let resolve!: () => void; const promise = new Promise<void>((done) => (resolve = done))`; one that never settles: `new Promise(() => {})`.
- **Live regions are shared:** a test that expects no announcement uses a message no other test announces.
- **A rejection a library logs:** reject with an `Error`, and silence `console.warn` and `console.error` with `vi.spyOn(...).mockImplementation(() => {})` in that test only, restored with `vi.restoreAllMocks()` in `afterEach`.
- **A translated text** by its key, not its translation: provide a made-up message with `provideLocale('en', { messages: { confirm: 'confirm-message' } })` and expect that.
- **Transitions and animations** run at 0s (`tests/setup/browser.css`). When behavior depends on one, turn it back on for that test with a `<style>` that targets the node by `data-ui`, added in `beforeAll` and removed in `afterAll`.
- **A node outside the container** (a `container` element, a button outside a box): create it in the test, append it in `beforeEach` and remove it in `afterEach`.

## 6. Running tests

### Who runs them

- **Claude doesn't run tests** unless the user asks: not the specs, not the break-it-on-purpose loop, not `npm run check`. Write the code and the tests, then stop and say what to run.
- Lint or typecheck only when the user asks. Before a commit, run `npx prettier --check` on the changed files: CI fails on format.
- **Hand-over:** the branch checked out in `C:\APPS\ui` (the folder open in VS Code), with the changes uncommitted so the diffs show in Source Control. No commit until the user asks.

### How to run them

- Browser tests run in Playwright's Chromium: install it once with `npx playwright install chromium`.
- One file: `npx vitest run <path>`; one test: add `-t "<title>"`.
- **Uppercase drive:** run from `C:\APPS\ui` in PowerShell. From `c:\APPS\ui` (lowercase, the Bash tool's default) vitest loads twice and every spec fails. These are not real regressions.
- **A run that hangs** with a count like 59/60 stops at the next test: number the tests in order to find it.

## 7. Break it on purpose

Done by the user, or by Claude only when asked.

1. For each test, break what makes its scenario true: remove the condition, move the spread, skip the call, or stop passing the prop.
2. Run the tests and confirm that test fails.
3. Restore the file.
4. A test that still passes checks nothing: fix it so it fails when the scenario stops being true.
5. Report which breaks were caught.

## 8. Probes

To learn how something behaves (which attributes ui-sdk keeps, where focus lands, whether a node is in the top layer):

- Write a throwaway `probe.spec.browser.tsx`, one `it` per case: a case that breaks the page must not hide the others.
- `console.log` from the browser doesn't reach the terminal: collect lines and `throw new Error(lines.join('\n'))` at the end.
- Read the library's code in `node_modules/@ui-sdk` first: it often answers without a probe.
- Delete the probe when done.

## 9. Leave no trace

Experiments (break runs, probes) leave nothing in the repo.

- Restore every file you broke.
- Failure screenshots are off (`screenshotFailures: false` in `vitest.config.ts`).
- Before reporting, check `git status --short --untracked-files=all` for new untracked files.

## 10. Components without tests

- Some components have no tests on purpose, AlertDialog among them. Don't write, recover or propose tests for them, nor flag them as missing, until the user asks.
