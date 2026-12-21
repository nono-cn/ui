# AlertDialog

## Purpose

A modal dialog that interrupts the user with an important question, like confirming a destructive action, and waits for an answer: Cancel or Confirm. It can open from a trigger, from v-model or from code, show an icon, a question, a description and extra content, and keep the confirm button pending while an async action runs.

## Requirements

### Requirement: Base

Every alert dialog MUST render, while open, a backdrop and a centered dialog with a footer that holds a Cancel and a Confirm button. While closed, it MUST render neither.

#### Scenario: every alert dialog

- **WHEN** the alert dialog is open, whatever its props
- **THEN** a backdrop covers its area, the screen or its box with `inline`, with the overlay color and a light blur (`inset-0 z-50 bg-overlay backdrop-blur-xs`), and fades in and out (`transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0`)
- **AND** the dialog is a box centered in that area, as tall as its content, as wide as the area less a margin up to a maximum, with rounded corners, a border, the background color, padding, small text and a shadow, laying out its sections in a grid with a gap (`inset-0 z-50 m-auto grid h-fit w-[calc(100%-2rem)] max-w-lg gap-6 rounded-xl border bg-background p-6 text-sm text-foreground shadow-lg outline-none`)
- **AND** the dialog fades and scales in and out, only fading when the user prefers reduced motion (`transition-[opacity,scale] duration-150 motion-reduce:transition-opacity data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0`)
- **AND** the dialog is an alert dialog that can take focus (`role="alertdialog"`, `tabindex="-1"`), and it and the backdrop are marked as open (`data-open`)
- **AND** the footer stacks the buttons with Confirm on top on small screens, and puts them in a row at the end on wider ones, Cancel first (`flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`)
- **AND** there is no header and no body

#### Scenario: nested

- **WHEN** the alert dialog opens inside another dialog
- **THEN** its backdrop and dialog are marked as nested (`data-nested`), and the outer ones as having a nested dialog open (`data-nested-open`)

### Requirement: Prop label

The alert dialog MUST render `label` as the question, in a heading in a header before the footer. The heading MUST render when `label` or the label slot is given, and MUST name the dialog. The header MUST render when the alert dialog has a label, a description or an icon, from their props or slots, and not otherwise.

#### Scenario: with label

- **WHEN** `label` is `Delete this project?`
- **THEN** it shows in the label, inside a header before the footer
- **AND** the header stacks its content centered on small screens and aligned to the start on wider ones (`grid place-items-center gap-1.5 text-center sm:place-items-start sm:text-start`)
- **AND** the label is an `h2` in the heading font and transform, large and semibold, with a tight line height and no margin (`m-0 text-lg leading-tight font-semibold font-(family-name:--font-heading) [text-transform:var(--heading-transform)]`)
- **AND** the dialog is named by it (`aria-labelledby` the label's `id`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, without the label slot
- **THEN** there is no label

### Requirement: Prop description

The alert dialog MUST render `description` in the header, after the label. The description MUST render when `description` or the description slot is given, and MUST describe the dialog.

#### Scenario: with description

- **WHEN** `description` is `This deletes the project and its files for everyone.`, with a label
- **THEN** it shows in the description, in the header after the label
- **AND** the description is a `p` in small, muted text with no margin, whose links are underlined and turn to the text color on hover (`m-0 text-sm text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground`)
- **AND** the dialog is described by it (`aria-describedby` the description's `id`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given, without the description slot
- **THEN** there is no description

#### Scenario: with description and without label

- **WHEN** `description` is given and `label` is not
- **THEN** the header renders with the description only

### Requirement: Prop icon

The alert dialog MUST render `icon` in a media box at the start of the header: above the label on small screens, and beside the label and the description on wider ones.

#### Scenario: with icon

- **WHEN** `icon` is `trash2`, with a label and a description
- **THEN** the trash2 icon shows in a media box at the start of the header, with a gap below it on small screens, spanning the label and the description on wider ones (`mb-2 flex sm:row-span-2 sm:mb-0`)
- **AND** on wider screens the header has two columns with a gap between them (`sm:grid-cols-[auto_1fr] sm:gap-x-4`), and the label and the description go in the second one (`sm:col-start-2`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, without the icon slot
- **THEN** there is no media box, and the header has one column

#### Scenario: with icon and without label

- **WHEN** `icon` is given, and neither `label` nor `description`
- **THEN** the header renders with the media box only

### Requirement: Prop confirmButton

The alert dialog MUST render a Confirm button last in the footer, a solid primary button with the locale's confirm text, that takes the props in `confirmButton` over those. Pressing it MUST close the dialog with the return value `confirm`.

#### Scenario: without confirmButton

- **WHEN** `confirmButton` is not given
- **THEN** the confirm button is named with the locale's `confirm` text, Confirm in English
- **AND** it is a solid primary Button

#### Scenario: with confirmButton

- **WHEN** `confirmButton` is `{ label: 'Delete project', color: 'error' }`
- **THEN** the confirm button takes those props over its own: it is named Delete project, in the error color

#### Scenario: the confirm button confirms

- **WHEN** the user presses the confirm button
- **THEN** the dialog closes, emitting `openChange` with `returnValue` `confirm`

### Requirement: Prop cancelButton

The alert dialog MUST render a Cancel button first in the footer, an outline neutral button with the locale's cancel text, that takes the props in `cancelButton` over those. Pressing it MUST close the dialog with the return value `cancel`. With `cancelButton` false and no cancel slot, there MUST be no cancel button.

#### Scenario: without cancelButton

- **WHEN** `cancelButton` is not given
- **THEN** the cancel button is named with the locale's `cancel` text, Cancel in English
- **AND** it is an outline neutral Button

#### Scenario: with cancelButton

- **WHEN** `cancelButton` is `{ label: 'Keep project', variant: 'plain', color: 'primary' }`
- **THEN** the cancel button takes those props over its own: it is named Keep project, plain and in the primary color

#### Scenario: with cancelButton false

- **WHEN** `cancelButton` is false
- **THEN** the footer holds only the confirm button

#### Scenario: the cancel button cancels

- **WHEN** the user presses the cancel button
- **THEN** the dialog closes, emitting `openChange` with `returnValue` `cancel`

### Requirement: Prop onConfirm

The alert dialog MUST call `onConfirm` when the confirm button is pressed, before closing, with the event and details of the press. While a promise it returns is pending, the dialog MUST stay open, the confirm button MUST be marked busy (`aria-busy="true"`, `data-pending`) and show `loadingIcon`, `spinner` by default, spinning in its leading box in place of its icon, every button in the footer MUST be disabled but stay focusable (`aria-disabled="true"`, `data-disabled`), and Escape MUST NOT close it. Once the promise resolves, the dialog MUST close with the return value `confirm`; if it rejects, the dialog MUST stay open and stop being pending. While pending, screen readers MUST hear `pendingAnnouncement` after a second; without it, nothing.

#### Scenario: with onConfirm returning a promise

- **WHEN** `onConfirm` returns a promise and the user presses the confirm button
- **THEN** the dialog stays open, and the confirm button is marked busy (`aria-busy="true"`, `data-pending`)
- **AND** the confirm button shows a spinner icon that spins and fills its leading box (`size-full shrink-0 animate-spin`), in place of its icon
- **AND** every footer button is disabled, faded, and stays focusable (`aria-disabled="true"`, `data-disabled`)
- **AND** the slots receive `pending` true

#### Scenario: with onConfirm returning a promise and loadingIcon

- **WHEN** `loadingIcon` is `refresh`, `onConfirm` returns a promise and the user presses the confirm button
- **THEN** the confirm button shows the refresh icon, spinning, in place of the spinner

#### Scenario: the action resolves

- **WHEN** the promise `onConfirm` returned resolves
- **THEN** the dialog closes with the return value `confirm`

#### Scenario: the action rejects

- **WHEN** the promise `onConfirm` returned rejects
- **THEN** the dialog stays open, and nothing is pending

#### Scenario: Escape while pending

- **WHEN** an action is pending and the user presses Escape
- **THEN** the dialog stays open, and emits `dismissAttempt` with reason `escape-key`

#### Scenario: with pendingAnnouncement

- **WHEN** `pendingAnnouncement` is `Deleting project` and the action runs for over a second
- **THEN** screen readers hear Deleting project

#### Scenario: with onConfirm returning nothing

- **WHEN** `onConfirm` returns a value that is not a promise
- **THEN** the dialog closes right away

### Requirement: Prop open

The alert dialog MUST be open while `open` is true and closed while it is false. It MUST take `open` as its `v-model:open`, and MUST emit `update:open` each time it opens or closes, but not when the change is canceled.

#### Scenario: with open

- **WHEN** `open` is true
- **THEN** the backdrop and the dialog render

#### Scenario: without open

- **WHEN** `open` is false
- **THEN** neither the backdrop nor the dialog render

#### Scenario: opening and closing update open

- **WHEN** the user presses the trigger, then the cancel button
- **THEN** it emits `update:open` with true, then with false

### Requirement: Prop defaultOpen

Without `open`, the alert dialog MUST start open when `defaultOpen` is true, and closed otherwise.

#### Scenario: with defaultOpen

- **WHEN** `defaultOpen` is true and `open` is not given
- **THEN** the dialog is open on mount

#### Scenario: without defaultOpen

- **WHEN** neither `defaultOpen` nor `open` is given
- **THEN** the dialog is closed on mount

### Requirement: Prop dismissible

When `dismissible` is true, true by default, Escape MUST close the alert dialog with no return value. When it is false, Escape MUST NOT close it and MUST emit `dismissAttempt` with the reason `escape-key` instead; the buttons, the slots' `close` and the expose MUST still close it.

#### Scenario: Escape closes it

- **WHEN** `dismissible` is true or not given and the user presses Escape
- **THEN** the dialog closes, emitting `openChange` with reason `escape-key` and no `returnValue`

#### Scenario: without dismissible

- **WHEN** `dismissible` is false and the user presses Escape
- **THEN** the dialog stays open, and emits `dismissAttempt` with reason `escape-key`

#### Scenario: without dismissible, the buttons and the expose still close it

- **WHEN** `dismissible` is false and the user presses the cancel button, or `close()` of the expose is called
- **THEN** the dialog closes

### Requirement: Prop disabled

When `disabled` is true, pressing the trigger or the shortcut MUST NOT open the alert dialog, and the default slot MUST receive `disabled` true. The expose and `open` MUST still open it.

#### Scenario: with disabled

- **WHEN** `disabled` is true and the user presses the trigger
- **THEN** the dialog stays closed
- **AND** the default slot receives `disabled` true

#### Scenario: with disabled and shortcut

- **WHEN** `disabled` is true and the user presses `shortcut`
- **THEN** the dialog stays closed

#### Scenario: with disabled, the expose and open still open it

- **WHEN** `disabled` is true and `open()` of the expose is called, or `open` is true
- **THEN** the dialog opens

### Requirement: Prop shortcut

The alert dialog MUST press its trigger when the user presses `shortcut` on the page, like `mod+shift+d`, where mod is Command on Apple platforms and Control elsewhere. The trigger MUST announce the shortcut (`aria-keyshortcuts`), and the default slot MUST receive it formatted for the platform, like ⌘⇧D on Apple and Ctrl+Shift+D elsewhere; without `shortcut`, an empty string.

#### Scenario: with shortcut

- **WHEN** `shortcut` is `mod+shift+d`
- **THEN** the trigger announces it (`aria-keyshortcuts`)

#### Scenario: pressing the shortcut opens it

- **WHEN** `shortcut` is `mod+shift+d` and the user presses it
- **THEN** the dialog opens

#### Scenario: with shortcut and default slot

- **WHEN** `shortcut` is `mod+shift+d` and the default slot is given
- **THEN** the slot receives `shortcut` formatted for the platform, as a Kbd shows it

#### Scenario: without shortcut

- **WHEN** `shortcut` is not given and the default slot is given
- **THEN** the slot receives `shortcut` as an empty string

### Requirement: Prop container

The alert dialog MUST render its backdrop and dialog inside `container` when given, and in place, where the alert dialog is, otherwise.

#### Scenario: with container

- **WHEN** `container` is an element and the dialog opens
- **THEN** the backdrop and the dialog are inside that element

#### Scenario: without container

- **WHEN** `container` is not given and the dialog opens
- **THEN** the backdrop and the dialog render in place, where the alert dialog is

### Requirement: Prop initialFocus

When the alert dialog opens, it MUST move focus after `initialFocus`: with `auto`, the default, to the first button in it, Cancel, or Confirm without it; with `content`, to the dialog itself; with `none`, like `auto`, since an alert dialog always takes focus; and with a selector, an element or a function that returns one, to that element.

#### Scenario: with initialFocus auto

- **WHEN** `initialFocus` is `auto` or not given and the dialog opens
- **THEN** focus is on the cancel button

#### Scenario: with initialFocus auto and cancelButton false

- **WHEN** `initialFocus` is `auto` and `cancelButton` is false, and the dialog opens
- **THEN** focus is on the confirm button

#### Scenario: with initialFocus content

- **WHEN** `initialFocus` is `content` and the dialog opens
- **THEN** focus is on the dialog

#### Scenario: with initialFocus none

- **WHEN** `initialFocus` is `none` and the dialog opens
- **THEN** focus is on the cancel button, as with `auto`, since an alert dialog always takes focus

#### Scenario: with initialFocus selector

- **WHEN** `initialFocus` is a selector of an element in the dialog and the dialog opens
- **THEN** focus is on that element

### Requirement: Prop finalFocus

When the alert dialog closes with focus inside it, it MUST move focus after `finalFocus`: with `trigger`, the default, back to the trigger; with `none`, nowhere; and with a selector, an element or a function that returns one, to that element.

#### Scenario: with finalFocus trigger

- **WHEN** `finalFocus` is `trigger` or not given and the dialog closes
- **THEN** focus is back on the trigger

#### Scenario: with finalFocus none

- **WHEN** `finalFocus` is `none` and the dialog, opened from the trigger, closes
- **THEN** focus does not go back to the trigger

#### Scenario: with finalFocus selector

- **WHEN** `finalFocus` is a selector of an element on the page and the dialog closes
- **THEN** focus is on that element

### Requirement: Prop keepMounted

When `keepMounted` is true, the closed alert dialog MUST keep its backdrop and dialog in the page, hidden. When it is false, the default, they MUST leave the page while it is closed.

#### Scenario: with keepMounted

- **WHEN** `keepMounted` is true and the dialog is closed
- **THEN** the backdrop and the dialog render hidden and marked as closed (`hidden`, `data-closed`)

#### Scenario: without keepMounted

- **WHEN** `keepMounted` is false or not given and the open dialog closes
- **THEN** the backdrop and the dialog leave the page

### Requirement: Prop inline

When `inline` is false, the default, the alert dialog MUST show its backdrop and dialog in the top layer, above the whole page, and the backdrop MUST cover the screen. When it is true, they MUST stay in the page's flow instead, covering its nearest positioned ancestor instead of the screen; focus MUST still stay inside the dialog and the rest of the page MUST still be inert.

#### Scenario: without inline

- **WHEN** `inline` is false or not given and the dialog opens
- **THEN** the backdrop and the dialog are fixed to the screen (`fixed`), in the top layer above the whole page

#### Scenario: with inline

- **WHEN** `inline` is true and the dialog opens inside a positioned box
- **THEN** the backdrop and the dialog stay in the page's flow, positioned against that box (`absolute`), so the backdrop covers the box and the dialog is centered in it
- **AND** focus is on the cancel button, and the rest of the page is inert

### Requirement: Emit openChange

The alert dialog MUST emit `openChange` before it opens or closes, with whether it opens and details: why (`reason`, like `trigger-press`, `close-press`, `escape-key`, `shortcut` or `imperative`), the return value that closes it (`returnValue`), the event behind it, and `cancel()`. Calling `cancel()` MUST keep it as it was, and then it MUST NOT emit `update:open`.

#### Scenario: openChange carries why

- **WHEN** the user presses the trigger
- **THEN** it emits `openChange` with true and reason `trigger-press`

#### Scenario: canceling openChange

- **WHEN** the user presses the cancel button and the listener calls `details.cancel()`
- **THEN** the dialog stays open, and does not emit `update:open`

### Requirement: Emit openChangeComplete

The alert dialog MUST emit `openChangeComplete` with whether it is open once it has opened or closed, after its animation.

#### Scenario: openChangeComplete after closing

- **WHEN** the dialog closes and its animation ends
- **THEN** it emits `openChangeComplete` with false

### Requirement: Emit dismissAttempt

The alert dialog MUST emit `dismissAttempt` each time it refuses to close on a dismissal by the user, with how they tried (`reason`) and the DOM event behind it (`event`). The requirement of what refuses it states its reason.

#### Scenario: dismissAttempt carries how and the event

- **WHEN** a dismissal is refused
- **THEN** it emits `dismissAttempt` with the reason and the DOM event behind it

### Requirement: Slot default

The `default` slot MUST render the trigger, in place, and its first element MUST open the alert dialog when pressed, and get the attributes that tie it to the dialog (`aria-haspopup="dialog"`). It MUST receive whether the dialog is open (`open`), whether the trigger is disabled (`disabled`) and the formatted shortcut (`shortcut`). Without it, there MUST be no trigger, and the dialog MUST open only from `open`, `defaultOpen` or the expose.

#### Scenario: with default slot

- **WHEN** the default slot is a Button
- **THEN** the Button renders where the alert dialog is, with `aria-haspopup="dialog"`, and the dialog is closed

#### Scenario: pressing the trigger opens it

- **WHEN** the user presses the trigger
- **THEN** the dialog opens, and the slot receives `open` true

### Requirement: Slot icon

The `icon` slot MUST render in the media box in place of `icon`, and the media box MUST render when either is given. It MUST receive the dialog's state: whether it is open (`open`), opened inside another dialog (`nested`), has a dialog open inside it (`nestedOpen`), whether an action is pending (`pending`), and `close(value?)`, which closes it with that return value. The other dialog slots receive the same.

#### Scenario: with icon slot

- **WHEN** the icon slot is given and `icon` is `trash2`
- **THEN** its content shows in the media box, in place of the icon

#### Scenario: close from a slot

- **WHEN** a slot calls `close('confirm')`
- **THEN** the dialog closes, emitting `openChange` with `returnValue` `confirm`, without running `onConfirm`

### Requirement: Slot label

The `label` slot MUST render inside the label heading in place of `label`. It receives the state described in the icon slot.

#### Scenario: with label slot

- **WHEN** the label slot is given
- **THEN** its content shows inside the `h2`, in place of `label`

### Requirement: Slot description

The `description` slot MUST render inside the description in place of `description`. It receives the state described in the icon slot.

#### Scenario: with description slot

- **WHEN** the description slot is given
- **THEN** its content shows inside the `p`, in place of `description`

### Requirement: Slot content

The `content` slot MUST render in a body between the header and the footer, and without it there MUST be no body. It receives the state described in the icon slot.

#### Scenario: with content slot

- **WHEN** the content slot is given
- **THEN** its content shows in a body that can shrink below its content's width (`min-w-0`), between the header and the footer

### Requirement: Slot cancel

The `cancel` slot MUST render in place of the cancel button, even when `cancelButton` is false, and its first element MUST close the dialog with the return value `cancel` when pressed. It receives the state described in the icon slot.

#### Scenario: with cancel slot

- **WHEN** the cancel slot is a button named Keep project
- **THEN** it shows first in the footer, in place of the cancel button

#### Scenario: with cancel slot and cancelButton false

- **WHEN** the cancel slot is given and `cancelButton` is false
- **THEN** the cancel slot still shows

### Requirement: Slot confirm

The `confirm` slot MUST render in place of the confirm button, and its first element MUST run `onConfirm` and close the dialog with the return value `confirm` when pressed. It receives the state described in the icon slot.

#### Scenario: with confirm slot

- **WHEN** the confirm slot is a button named Delete
- **THEN** it shows last in the footer, in place of the confirm button

### Requirement: Expose open

The alert dialog MUST expose `open(options?)`, which opens it and returns a promise that resolves once it closes, with why (`reason`), how the user closed it (`source`) and the return value that closed it (`returnValue`); if the component unmounts while open, it resolves with reason `unmount`. `options.reason` and `options.event` MUST reach `openChange`, `imperative` by default. When `options.signal` aborts, the dialog MUST close with reason `imperative`, and an already aborted signal MUST NOT open it.

#### Scenario: open resolves with the answer

- **WHEN** `open()` is called and the user presses the confirm button
- **THEN** the promise resolves with `returnValue` `confirm`

#### Scenario: open with an aborted signal

- **WHEN** `open({ signal })` is called and the signal aborts while the dialog is open
- **THEN** the dialog closes and the promise resolves with reason `imperative`

### Requirement: Expose setOpen

The alert dialog MUST expose `setOpen(open, options?)`, which opens or closes it, returning false when the change is canceled or changes nothing. `options.reason` and `options.event` MUST reach `openChange`, `imperative` by default.

#### Scenario: setOpen opens it

- **WHEN** `setOpen(true)` is called on a closed dialog
- **THEN** the dialog opens and it returns true

### Requirement: Expose close

The alert dialog MUST expose `close(options?)`, which closes it with `options.returnValue`, returning false when the change is canceled or changes nothing, and `options.reason` and `options.event` MUST reach `openChange`, `imperative` by default.

#### Scenario: close with a return value

- **WHEN** `close({ returnValue: 'confirm' })` is called on an open dialog
- **THEN** the dialog closes with the return value `confirm`

### Requirement: Expose toggle

The alert dialog MUST expose `toggle(options?)`, which opens it when closed and closes it when open, returning false when the change is canceled, and `options.reason` and `options.event` MUST reach `openChange`, `imperative` by default.

#### Scenario: toggle opens a closed dialog

- **WHEN** `toggle()` is called on a closed dialog
- **THEN** the dialog opens

### Requirement: Expose isOpen

The alert dialog MUST expose `isOpen()`, which returns whether it is open.

#### Scenario: isOpen while open

- **WHEN** the dialog is open and `isOpen()` is called
- **THEN** it returns true

### Requirement: Expose focus

The alert dialog MUST expose `focus()`, which moves focus to the trigger.

#### Scenario: focus moves to the trigger

- **WHEN** `focus()` is called
- **THEN** focus is on the trigger

### Requirement: Behavior pointer

Pressing outside the dialog, on the backdrop or the page, MUST NOT close the alert dialog, and MUST emit `dismissAttempt` with the reason `outside-press`.

#### Scenario: an outside press keeps it open

- **WHEN** the dialog is open and the user presses the backdrop
- **THEN** the dialog stays open, and emits `dismissAttempt` with reason `outside-press`

### Requirement: Behavior focus

While the alert dialog is open, focus MUST stay inside the dialog: Tab and Shift+Tab MUST cycle between its focusable elements. The rest of the page MUST NOT take focus or presses, MUST NOT be reached by screen readers, and MUST NOT scroll.

#### Scenario: Tab cycles inside the dialog

- **WHEN** focus is on the confirm button and the user presses Tab
- **THEN** focus moves to the cancel button

#### Scenario: the page is inert

- **WHEN** the dialog is open
- **THEN** the elements outside it are inert, and the page does not scroll
