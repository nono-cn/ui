import {
  withSource,
  type ComponentDocConfig,
  type ExampleSlotContent,
} from '@docs/config/component-docs'
import { AlertDialog, alertDialogDefaults, Button, iconAttrsExclude } from '@nono/ui'

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function trigger(label: string): ExampleSlotContent {
  return { name: 'Button', component: Button, props: { label, variant: 'outline' } }
}

const header = {
  label: 'Delete this project?',
  description: 'This deletes the project and its files for everyone. You cannot undo it.',
}

const destructive = {
  ...header,
  icon: 'trash2',
  confirmButton: { label: 'Delete project', color: 'error' },
}

const contextSlot = { type: 'AlertDialogContext', typeLink: '#alert-dialog-context' }

const alertDialog: ComponentDocConfig = {
  slug: 'alert-dialog',
  title: 'AlertDialog',
  description: 'A modal dialog that interrupts with an important question and waits for an answer.',
  component: AlertDialog,
  slot: trigger('Delete project'),
  snapshots: {
    cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2',
    preview: 'relative h-96 w-full',
    live: false,
  },
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put the trigger in the default slot, or leave it out and open it with v-model:open or the exposed open(). label asks the question and description says what agreeing does. Cancel closes it, and Confirm runs onConfirm and closes it.',
      props: () => header,
    },
  ],
  examples: [
    {
      title: 'Icon',
      description:
        'icon shows above the question on small screens and beside it on wide ones. The icon slot replaces it with any media.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: ['trash2', 'warning', 'info', 'success', 'error'],
          default: 'trash2',
        },
      ],
      props: (state) => ({ ...header, icon: state.icon! }),
    },
    {
      title: 'Confirm button',
      description:
        'confirmButton takes Button props over the solid primary Confirm. For a destructive answer, name it after what it does and give it the error color.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: ['error', 'primary', 'warning'],
          default: 'error',
        },
      ],
      props: (state) => ({
        ...header,
        confirmButton: { label: 'Delete project', color: state.color! },
      }),
    },
    {
      title: 'Cancel button',
      description:
        'cancelButton takes Button props over the outline neutral Cancel. false leaves a single answer, for a notice.',
      controls: [
        {
          key: 'cancel',
          label: 'Cancel button',
          type: 'select',
          options: ['label', 'false'],
          default: 'label',
        },
      ],
      props: (state) => ({
        ...header,
        cancelButton: state.cancel === 'false' ? false : { label: 'Keep project' },
      }),
    },
    {
      title: 'Async confirm',
      description:
        'When onConfirm returns a Promise, the dialog stays open while it runs: the confirm button shows a spinner, both buttons are disabled but keep focus, and Escape does nothing. It closes once the Promise resolves. pendingAnnouncement is read out after a second.',
      controls: [],
      props: () => ({ ...destructive, pendingAnnouncement: 'Deleting project' }),
      handlers: [
        {
          event: 'onConfirm',
          name: 'deleteProject',
          source: 'const deleteProject = () => new Promise((resolve) => setTimeout(resolve, 2000))',
          handler: () => wait(2000),
        },
      ],
    },
    {
      title: 'Failed confirm',
      description:
        'When the Promise rejects, the dialog stays open and the buttons work again, so the user can retry or cancel.',
      controls: [],
      props: () => destructive,
      handlers: [
        {
          event: 'onConfirm',
          name: 'deleteProject',
          source:
            "const deleteProject = () =>\n  new Promise((_, reject) => setTimeout(() => reject(new Error('Offline')), 1500))",
          handler: () => wait(1500).then(() => Promise.reject(new Error('Offline'))),
        },
      ],
    },
    {
      title: 'Content',
      description: 'The content slot goes between the question and the buttons.',
      controls: [],
      props: () => ({
        label: 'Sign out of all devices?',
        description: 'You will need to sign in again on each of them.',
        confirmButton: { label: 'Sign out' },
        ui: withSource("{ body: () => ({ class: 'rounded-lg bg-muted p-3' }) }", {
          body: () => ({ class: 'rounded-lg bg-muted p-3' }),
        }),
      }),
      slot: [
        trigger('Sign out'),
        { slot: 'content', text: 'Signed in on 3 devices: MacBook Pro, iPhone 15 and Chrome.' },
      ],
    },
    {
      title: 'Custom buttons',
      description:
        'The cancel and confirm slots replace the buttons. Their first element still closes the dialog with cancel or confirm, and the confirm one still runs onConfirm.',
      controls: [],
      props: () => header,
      slot: [
        trigger('Delete project'),
        {
          slot: 'cancel',
          name: 'Button',
          component: Button,
          props: { label: 'Not now', variant: 'ghost', color: 'neutral' },
        },
        {
          slot: 'confirm',
          name: 'Button',
          component: Button,
          props: { label: 'Delete forever', color: 'error', icon: 'trash2' },
        },
      ],
    },
    {
      title: 'Not dismissible',
      description:
        'dismissible false keeps it open on Escape, for unsaved work, and emits dismissAttempt instead. The buttons still close it.',
      controls: [],
      props: () => ({ ...header, dismissible: false }),
      handlers: [
        {
          event: 'dismissAttempt',
          name: 'warn',
          source: "const warn = () => console.log('Answer the question to close it')",
          handler: () => console.log('Answer the question to close it'),
        },
      ],
    },
    {
      title: 'Initial focus',
      description:
        'Opening it focuses the first button, Cancel, the least destructive answer. initialFocus content focuses the dialog itself.',
      controls: [
        {
          key: 'initialFocus',
          label: 'initialFocus',
          type: 'select',
          options: ['auto', 'content'],
          default: 'content',
        },
      ],
      props: (state) => ({ ...header, initialFocus: state.initialFocus! }),
    },
    {
      title: 'Shortcut',
      description:
        'shortcut presses the trigger from anywhere on the page, formatted for the platform: mod+shift+d is ⌘⇧D on Apple and Ctrl+Shift+D elsewhere.',
      controls: [],
      props: () => ({ ...header, shortcut: 'mod+shift+d' }),
    },
    {
      title: 'Disabled',
      description: 'disabled stops the trigger and the shortcut from opening it.',
      controls: [],
      props: () => ({ ...header, disabled: true }),
    },
    {
      title: 'Inline',
      description:
        'inline renders the backdrop and the dialog inside the nearest positioned box instead of above the page, for previews and frames. Focus still stays inside, and the rest of the page is still inert.',
      controls: [],
      props: () => ({ ...destructive, inline: true }),
      previewClass: 'min-h-96 sm:min-h-96',
    },
  ],
  accessibility: [
    {
      title: 'An alert dialog',
      description:
        'The content has the alertdialog role, named by its label and described by its description, so give it both. The rest of the page is inert and does not scroll while it is open.',
    },
    {
      title: 'Focus',
      description:
        'Opening it focuses the first button, Cancel, the least destructive answer. Tab cycles between the buttons and closing returns focus to the trigger.',
    },
    {
      title: 'Keyboard',
      description:
        'Escape closes it like Cancel unless dismissible is false. Pressing outside never closes it.',
    },
    {
      title: 'Pending actions',
      description:
        'While onConfirm runs, its button shows a spinner and has aria-busy and aria-disabled, and Cancel and Escape do nothing. pendingAnnouncement is read out after a second.',
    },
  ],
  api: {
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'The question, as an h2 that names the dialog. The label slot replaces it.',
      },
      {
        name: 'description',
        type: 'string',
        description:
          'What agreeing does, as a p that describes the dialog. The description slot replaces it.',
      },
      {
        name: 'icon',
        type: 'IconName',
        description: 'Icon shown above or beside the label. The icon slot replaces it.',
      },
      {
        name: 'confirmButton',
        type: 'ButtonProps',
        typeLink: '/components/button#props',
        description:
          'Props of the confirm button, which runs onConfirm and closes with returnValue confirm.',
      },
      {
        name: 'cancelButton',
        type: 'ButtonProps | false',
        typeLink: '/components/button#props',
        description:
          'Props of the cancel button, which closes with returnValue cancel. false hides it.',
      },
      {
        name: 'onConfirm',
        type: '(event: Event | undefined, details: AlertDialogConfirmDetails) => unknown',
        typeLink: '#alert-dialog-confirm-details',
        description:
          'Runs when the confirm button is pressed, before it closes. A returned Promise keeps it open and pending until it settles, and a rejected one keeps it open.',
      },
      {
        name: 'loadingIcon',
        type: 'IconName',
        default: `'${alertDialogDefaults.loadingIcon}'`,
        description: 'Icon the confirm button shows, spinning, while onConfirm runs.',
      },
      { name: 'open', type: 'boolean', description: 'Whether it is open, for v-model:open.' },
      {
        name: 'defaultOpen',
        type: 'boolean',
        default: 'false',
        description: 'Whether it starts open when uncontrolled.',
      },
      {
        name: 'dismissible',
        type: 'boolean',
        default: `${alertDialogDefaults.dismissible}`,
        description:
          'Whether Escape closes it. The buttons, close() from the slots and the exposed methods always can.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Stops the trigger from opening it.',
      },
      {
        name: 'shortcut',
        type: 'string',
        description:
          'Keyboard shortcut that presses the trigger, like mod+shift+d. Sets aria-keyshortcuts on it.',
      },
      {
        name: 'container',
        type: 'Element | DocumentFragment | null',
        description:
          'Renders the dialog inside this element, for shadow roots, iframes or a stacking context.',
      },
      {
        name: 'initialFocus',
        type: 'AlertDialogInitialFocus',
        typeLink: '#alert-dialog-initial-focus',
        default: "'auto'",
        description:
          'Where focus goes when it opens: the first button, the dialog, or a selector or element.',
      },
      {
        name: 'finalFocus',
        type: 'AlertDialogFinalFocus',
        typeLink: '#alert-dialog-final-focus',
        default: "'trigger'",
        description: 'Where focus goes when it closes while focus is inside.',
      },
      {
        name: 'keepMounted',
        type: 'boolean',
        default: 'false',
        description: 'Keeps the closed dialog in the page, hidden.',
      },
      {
        name: 'inline',
        type: 'boolean',
        default: `${alertDialogDefaults.inline}`,
        description:
          'Renders the backdrop and the dialog where the component is, inside the nearest positioned ancestor, instead of above the page. For previews and frames.',
      },
      {
        name: 'pendingAnnouncement',
        type: 'string',
        description: 'What screen readers hear once onConfirm has run for a second.',
      },
      {
        name: 'ui',
        type: 'AlertDialogUi',
        typeLink: '#alert-dialog-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'update:open',
        type: '(open: boolean) => void',
        description: 'Runs when it opens or closes. Not when the change is canceled.',
      },
      {
        name: 'openChange',
        type: '(open: boolean, details: AlertDialogOpenChangeDetails) => void',
        typeLink: '#alert-dialog-open-change-details',
        description:
          'Runs before it opens or closes. details.reason says why, details.returnValue which button closed it, and details.cancel() stops it.',
      },
      {
        name: 'openChangeComplete',
        type: '(open: boolean) => void',
        description: 'Runs once it has opened or closed, after the animation.',
      },
      {
        name: 'dismissAttempt',
        type: '(details: AlertDialogDismissAttemptDetails) => void',
        typeLink: '#alert-dialog-dismiss-attempt-details',
        description:
          'Runs when dismissible is false and Escape tried to close it, or an action is pending.',
      },
    ],
    slots: [
      {
        name: 'default',
        type: 'AlertDialogTriggerContext',
        typeLink: '#alert-dialog-trigger-context',
        description:
          'The trigger. Its first element gets the dialog attributes, listeners and ref, so put one element or component, not plain text. Leave it out to open the dialog from code.',
      },
      { name: 'icon', ...contextSlot, description: 'Replaces the icon.' },
      { name: 'label', ...contextSlot, description: 'Replaces label.' },
      { name: 'description', ...contextSlot, description: 'Replaces description.' },
      {
        name: 'content',
        ...contextSlot,
        description: 'Content between the description and the buttons.',
      },
      {
        name: 'cancel',
        ...contextSlot,
        description:
          'Replaces the cancel button. Its first element gets the close attributes and listeners, and closes with returnValue cancel. Shown even when cancelButton is false.',
      },
      {
        name: 'confirm',
        ...contextSlot,
        description:
          'Replaces the confirm button. Its first element gets the close attributes and listeners, runs onConfirm and closes with returnValue confirm.',
      },
    ],
    expose: [
      {
        name: 'open',
        type: '(options?: AlertDialogOpenOptions) => Promise<AlertDialogResult>',
        typeLink: ['#alert-dialog-open-options', '#alert-dialog-result'],
        description:
          'Opens it and resolves once it closes, with why, how and which button closed it. An aborted signal closes it, or never opens it.',
      },
      {
        name: 'setOpen',
        type: '(open: boolean, options?: AlertDialogChangeOptions) => boolean',
        typeLink: '#alert-dialog-change-options',
        description:
          'Opens or closes it, with the reason and event openChange receives. Returns false when the change is canceled or unchanged.',
      },
      {
        name: 'close',
        type: '(options?: AlertDialogCloseOptions) => boolean',
        typeLink: '#alert-dialog-close-options',
        description: 'Closes it with that returnValue, given to openChange and to open().',
      },
      {
        name: 'toggle',
        type: '(options?: AlertDialogChangeOptions) => boolean',
        typeLink: '#alert-dialog-change-options',
        description: 'Opens it when closed and closes it when open.',
      },
      { name: 'isOpen', type: '() => boolean', description: 'Whether it is open.' },
      { name: 'focus', type: '() => void', description: 'Moves focus to the trigger.' },
    ],
    types: [
      {
        name: 'AlertDialogTriggerContext',
        type: 'interface',
        fields: [
          { name: 'open', type: 'boolean', description: 'Whether the dialog is open.' },
          { name: 'disabled', type: 'boolean', description: 'Whether the trigger is disabled.' },
          {
            name: 'shortcut',
            type: 'string',
            description: 'The shortcut formatted for the platform, or an empty string.',
          },
        ],
      },
      {
        name: 'AlertDialogBackdropContext',
        type: 'interface',
        fields: [
          { name: 'open', type: 'boolean', description: 'Whether the dialog is open.' },
          {
            name: 'nested',
            type: 'boolean',
            description: 'Whether it opened inside another dialog.',
          },
          {
            name: 'nestedOpen',
            type: 'boolean',
            description: 'Whether a dialog opened inside it is open.',
          },
        ],
      },
      {
        name: 'AlertDialogContext',
        type: 'interface',
        fields: [
          { name: 'open', type: 'boolean', description: 'Whether the dialog is open.' },
          {
            name: 'nested',
            type: 'boolean',
            description: 'Whether it opened inside another dialog.',
          },
          {
            name: 'nestedOpen',
            type: 'boolean',
            description: 'Whether a dialog opened inside it is open.',
          },
          { name: 'pending', type: 'boolean', description: 'Whether onConfirm is running.' },
          {
            name: 'close',
            type: '(value?: string) => void',
            description:
              'Closes it with that returnValue, given to openChange and to the exposed open().',
          },
        ],
      },
      {
        name: 'AlertDialogUi',
        type: 'interface',
        ui: [
          {
            name: 'backdrop',
            type: '(state: AlertDialogBackdropContext) => HTMLAttributes',
            typeLink: '#alert-dialog-backdrop-context',
            kept: 'role, hidden',
          },
          {
            name: 'content',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: 'id, role, tabindex, style',
          },
          {
            name: 'header',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: '—',
          },
          {
            name: 'media',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: '—',
          },
          {
            name: 'icon',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: iconAttrsExclude.join(', '),
          },
          {
            name: 'label',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: 'id',
          },
          {
            name: 'description',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: 'id',
          },
          {
            name: 'body',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: '—',
          },
          {
            name: 'footer',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: '—',
          },
          {
            name: 'loadingIcon',
            type: '(state: AlertDialogContext) => HTMLAttributes',
            typeLink: '#alert-dialog-context',
            kept: iconAttrsExclude.join(', '),
          },
        ],
      },
      {
        name: 'AlertDialogInitialFocus',
        type: "'auto' | 'content' | string | HTMLElement | (() => HTMLElement | null | undefined)",
      },
      {
        name: 'AlertDialogFinalFocus',
        type: "'trigger' | 'none' | string | HTMLElement | (() => HTMLElement | null | undefined)",
      },
      {
        name: 'AlertDialogOpenChangeReason',
        type: "'trigger-press' | 'close-press' | 'escape-key' | 'parent-close' | 'back' | 'action' | 'shortcut' | 'imperative'",
      },
      {
        name: 'AlertDialogOpenChangeDetails',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: 'AlertDialogOpenChangeReason',
            typeLink: '#alert-dialog-open-change-reason',
            description: 'Why it opens or closes, like close-press from a button.',
          },
          {
            name: 'returnValue',
            type: 'string',
            description: 'confirm or cancel when a button closes it, or what close() passed.',
          },
          { name: 'event', type: 'Event', description: 'The DOM event behind it, if any.' },
          {
            name: 'source',
            type: 'ChangeSource',
            description:
              'How the user caused it: mouse, touch, pen, keyboard, virtual, agent or programmatic.',
          },
          { name: 'cancel', type: '() => void', description: 'Stops the change.' },
          { name: 'canceled', type: 'boolean', description: 'Whether cancel() was called.' },
        ],
      },
      {
        name: 'AlertDialogDismissAttemptDetails',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: "'escape-key' | 'back'",
            description: 'How the user tried to close it.',
          },
          { name: 'event', type: 'Event', description: 'The DOM event behind it, if any.' },
        ],
      },
      {
        name: 'AlertDialogConfirmDetails',
        type: 'interface',
        fields: [
          {
            name: 'source',
            type: 'ChangeSource',
            description:
              'How the confirm button was pressed: mouse, touch, pen, keyboard, virtual, agent or programmatic. After an await, a press by an agent reports programmatic.',
          },
        ],
      },
      {
        name: 'AlertDialogChangeOptions',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: 'AlertDialogOpenChangeReason',
            typeLink: '#alert-dialog-open-change-reason',
            description: 'The reason openChange receives. imperative by default.',
          },
          {
            name: 'event',
            type: 'Event',
            description: 'The DOM event behind it, given to openChange.',
          },
        ],
      },
      {
        name: 'AlertDialogOpenOptions',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: "'trigger-press' | 'shortcut' | 'imperative'",
            description: 'The reason openChange receives. imperative by default.',
          },
          {
            name: 'event',
            type: 'Event',
            description: 'The DOM event behind it, given to openChange.',
          },
          {
            name: 'signal',
            type: 'AbortSignal',
            description:
              'Closes it with reason imperative when it aborts. An already aborted signal never opens it.',
          },
        ],
      },
      {
        name: 'AlertDialogCloseOptions',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: 'AlertDialogOpenChangeReason',
            typeLink: '#alert-dialog-open-change-reason',
            description: 'The reason openChange receives. imperative by default.',
          },
          {
            name: 'event',
            type: 'Event',
            description: 'The DOM event behind it, given to openChange.',
          },
          {
            name: 'returnValue',
            type: 'string',
            description: 'The value it closes with, given to openChange and to open().',
          },
        ],
      },
      {
        name: 'AlertDialogResult',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: "AlertDialogOpenChangeReason | 'unmount'",
            typeLink: '#alert-dialog-open-change-reason',
            description: 'Why it closed. unmount when it left the page while open.',
          },
          {
            name: 'source',
            type: 'ChangeSource',
            description:
              'How the user closed it: mouse, touch, pen, keyboard, virtual or programmatic.',
          },
          {
            name: 'returnValue',
            type: 'string',
            description: 'The value it closed with, like confirm or cancel from the buttons.',
          },
        ],
      },
    ],
  },
}

export default alertDialog
