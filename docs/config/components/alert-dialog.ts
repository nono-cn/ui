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
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put the trigger in the default slot, or leave it out and open it with v-model:open or the exposed open(). label asks the question and description says what agreeing does. Cancel and Confirm close it, and emit cancel or confirm.',
      props: () => header,
    },
  ],
  examples: [
    {
      title: 'Destructive',
      description: 'Give the confirm button the error color and name it after what it does.',
      controls: [],
      props: () => destructive,
    },
    {
      title: 'Icon',
      description:
        'Show an icon above the question, or beside it on wide screens. The icon slot replaces it with any media.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: ['warning', 'info', 'success', 'error', 'trash2'],
          default: 'warning',
        },
      ],
      props: (state) => ({
        label: 'Leave without saving?',
        description: 'Your changes to this page will be lost.',
        icon: state.icon!,
        confirmButton: { label: 'Leave' },
      }),
      slot: trigger('Leave page'),
    },
    {
      title: 'Async action',
      description:
        'Give @action a function that returns a Promise. The dialog stays open and the button shows a spinner until it settles. If it rejects, the dialog stays open.',
      controls: [],
      props: () => ({ ...destructive, pendingAnnouncement: 'Deleting project' }),
      handlers: [
        {
          event: 'action',
          name: 'deleteProject',
          source: 'const deleteProject = () => new Promise((resolve) => setTimeout(resolve, 2000))',
          handler: () => wait(2000),
        },
      ],
    },
    {
      title: 'Content',
      description:
        'The content slot goes between the question and the buttons, for details about what changes.',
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
      title: 'Buttons',
      description:
        'confirmButton and cancelButton take Button props. cancelButton false leaves a single answer, for a notice.',
      controls: [],
      props: () => ({
        label: 'Your trial has ended',
        description: 'Choose a plan to keep using your projects.',
        icon: 'info',
        cancelButton: false,
        confirmButton: { label: 'Choose a plan', trailingIcon: 'plus' },
      }),
      slot: trigger('Show notice'),
    },
    {
      title: 'Not dismissible',
      description:
        'Keep it open on Escape, for unsaved work. Escape emits dismissAttempt instead. The buttons and the exposed methods still close it.',
      controls: [],
      props: () => ({ ...header, dismissible: false }),
    },
    {
      title: 'Shortcut',
      description:
        'Open it from the keyboard, formatted for the platform: mod+shift+d is ⌘⇧D on Apple and Ctrl+Shift+D elsewhere.',
      controls: [],
      props: () => ({ ...header, shortcut: 'mod+shift+d' }),
    },
    {
      title: 'Disabled',
      description: 'Stop the trigger from opening it.',
      controls: [],
      props: () => ({ ...header, disabled: true }),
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
        'Escape answers Cancel unless dismissible is false. Pressing outside never closes it.',
    },
    {
      title: 'Pending actions',
      description:
        'While @action runs, its button has aria-busy and aria-disabled, and Cancel and Escape do nothing. pendingAnnouncement is read out after a second.',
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
        description: 'Props of the confirm button, which closes with returnValue confirm.',
      },
      {
        name: 'cancelButton',
        type: 'ButtonProps | false',
        description:
          'Props of the cancel button, which closes with returnValue cancel. false hides it.',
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
        type: "'auto' | 'content' | 'none' | string | HTMLElement | (() => HTMLElement | null | undefined)",
        default: "'auto'",
        description:
          'Where focus goes when it opens: the first button, the dialog, nowhere, or a selector or element.',
      },
      {
        name: 'finalFocus',
        type: "'trigger' | 'none' | string | HTMLElement | (() => HTMLElement | null | undefined)",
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
        name: 'pendingAnnouncement',
        type: 'string',
        description: 'What screen readers hear once @action has run for a second.',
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
        name: 'action',
        type: '(event: Event | undefined, details: ActionDetails) => unknown',
        description:
          'Runs when the confirm button is pressed, before it closes. A returned Promise keeps it open and pending until it settles, and a rejected one keeps it open.',
      },
      {
        name: 'confirm',
        type: '() => void',
        description: 'Runs when it closes with returnValue confirm.',
      },
      {
        name: 'cancel',
        type: '() => void',
        description: 'Runs when it closes any other way: Cancel, Escape or the exposed methods.',
      },
      {
        name: 'update:open',
        type: '(open: boolean) => void',
        description: 'Runs when it opens or closes. Not when the change is canceled.',
      },
      {
        name: 'openChange',
        type: '(open: boolean, details: AlertDialogOpenChangeDetails) => void',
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
          'Replaces the confirm button. Its first element gets the close attributes and listeners, runs @action and closes with returnValue confirm.',
      },
    ],
    expose: [
      {
        name: 'open',
        type: '(options?) => Promise<{ reason, returnValue? }>',
        description: 'Opens it and resolves once it closes, with why and which button closed it.',
      },
      {
        name: 'setOpen',
        type: '(open: boolean, options?) => boolean',
        description: 'Opens or closes it. Returns false when the change is canceled or unchanged.',
      },
      {
        name: 'close',
        type: '(options?) => boolean',
        description: 'Closes it, with options.returnValue.',
      },
      { name: 'toggle', type: '(options?) => boolean', description: 'Opens or closes it.' },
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
          { name: 'pending', type: 'boolean', description: 'Whether @action is running.' },
          {
            name: 'close',
            type: '(value?: string) => void',
            description: 'Closes it with that returnValue, so close("confirm") emits confirm.',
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
        ],
      },
    ],
  },
}

export default alertDialog
