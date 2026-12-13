import {
  withSource,
  type ComponentDocConfig,
  type ExampleSlotContent,
} from '@docs/config/component-docs'
import { Button, Dialog, dialogDefaults, dialogPresentations, iconAttrsExclude } from '@nono/ui'

function trigger(label: string): ExampleSlotContent {
  return { name: 'Button', component: Button, props: { label, variant: 'outline' } }
}

function close(label: string, props: Record<string, string> = {}): ExampleSlotContent {
  return {
    slot: 'footer',
    name: 'Button',
    component: Button,
    props: { label, ...props },
    slotProps: ['close'],
    listeners: [
      {
        event: 'click',
        source: 'close()',
        handler: (slot) => (slot.close as () => void)(),
      },
    ],
  }
}

const header = {
  label: 'Edit profile',
  description: 'Change how others see you. Save when you are done.',
}

const content: ExampleSlotContent = {
  slot: 'content',
  text: 'Your name and photo show on your projects, comments and invitations.',
}

const footer = [close('Cancel', { variant: 'outline', color: 'neutral' }), close('Save')]

const terms = Array.from(
  { length: 12 },
  (_, index) =>
    `${index + 1}. You keep the rights to what you upload, and you let us store and show it to the people you share it with.`,
).join(' ')

const contextSlot = { type: 'DialogContext', typeLink: '#dialog-context' }

const dialog: ComponentDocConfig = {
  slug: 'dialog',
  title: 'Dialog',
  description: 'A window over the page for a task, like a form, that keeps the user in context.',
  component: Dialog,
  slot: [trigger('Edit profile'), content, ...footer],
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put the trigger in the default slot, or leave it out and open it with v-model:open or the exposed open(). label names it, the content slot holds the task and the footer slot its buttons. Every slot gets close(), which closes it.',
      props: () => header,
    },
  ],
  examples: [
    {
      title: 'Presentation',
      description:
        'sheet slides it up from the bottom, where a swipe down closes it. auto picks a sheet on small touch screens and a centered dialog elsewhere, each time it opens.',
      controls: [
        {
          key: 'presentation',
          label: 'Presentation',
          type: 'select',
          options: dialogPresentations,
          default: 'sheet',
        },
      ],
      props: (state) => ({ ...header, presentation: state.presentation! }),
      slot: [trigger('Edit profile'), content, ...footer],
    },
    {
      title: 'Fullscreen',
      description: 'Fill the whole screen, for a long task like an editor.',
      controls: [],
      props: () => ({ ...header, fullscreen: true }),
      slot: [trigger('Open editor'), content, ...footer],
    },
    {
      title: 'Long content',
      description:
        'The dialog never grows past the screen. The body scrolls, and the header and footer stay in view.',
      controls: [],
      props: () => ({ label: 'Terms of service', description: 'Last updated on 1 December.' }),
      slot: [trigger('Read terms'), { slot: 'content', text: terms }, close('Accept')],
    },
    {
      title: 'Icon',
      description:
        'Show an icon beside the label and description. The icon slot replaces it with any media.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: ['info', 'warning', 'success', 'error'],
          default: 'info',
        },
      ],
      props: (state) => ({ ...header, icon: state.icon! }),
    },
    {
      title: 'Close button',
      description:
        'closeButton takes Button props for the button in the corner, shown while the dialog is dismissible. The close slot replaces it.',
      controls: [],
      props: () => ({ ...header, closeButton: { variant: 'soft', size: 'xs' } }),
    },
    {
      title: 'Not dismissible',
      description:
        'Keep it open on Escape, an outside press or a swipe, for unsaved work. They emit dismissAttempt instead, and the close button hides. close() and the exposed methods still close it.',
      controls: [],
      props: () => ({ ...header, dismissible: false }),
    },
    {
      title: 'Non-modal',
      description:
        'modal false leaves the page usable beside it, with no backdrop, and Tab can leave it. trap-focus keeps Tab inside but leaves the page scrollable and clickable.',
      controls: [
        {
          key: 'modal',
          label: 'Modal',
          type: 'select',
          options: ['false', 'trap-focus'],
          default: 'false',
        },
      ],
      props: (state) => ({
        ...header,
        modal: state.modal === 'false' ? false : 'trap-focus',
        ui: withSource("{ content: () => ({ class: 'm-0 ms-auto me-4 mt-4' }) }", {
          content: () => ({ class: 'm-0 ms-auto me-4 mt-4' }),
        }),
      }),
    },
    {
      title: 'Shortcut',
      description:
        'Open it from the keyboard, formatted for the platform: mod+shift+e is ⌘⇧E on Apple and Ctrl+Shift+E elsewhere.',
      controls: [],
      props: () => ({ ...header, shortcut: 'mod+shift+e' }),
    },
  ],
  accessibility: [
    {
      title: 'A dialog',
      description:
        'The content has the dialog role, named by its label and described by its description. Give it a label, or an aria-label through ui.content.',
    },
    {
      title: 'Focus',
      description:
        'Opening it with the keyboard or mouse focuses the first focusable element, so the close button comes last in the page. Opening it with touch focuses the dialog itself, so no keyboard appears. Closing returns focus to the trigger.',
    },
    {
      title: 'Keyboard',
      description:
        'Escape closes the topmost dialog unless dismissible is false. While modal, Tab stays inside and the rest of the page is inert and does not scroll.',
    },
    {
      title: 'Pending',
      description: 'While pending, the content has aria-busy and the close button is disabled.',
    },
  ],
  api: {
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'The title, as an h2 that names the dialog. The label slot replaces it.',
      },
      {
        name: 'description',
        type: 'string',
        description:
          'A p under the label that describes the dialog. The description slot replaces it.',
      },
      {
        name: 'icon',
        type: 'IconName',
        description: 'Icon shown beside the label and description. The icon slot replaces it.',
      },
      {
        name: 'closeButton',
        type: 'ButtonProps',
        typeLink: '/components/button#props',
        description:
          'Button props of the close button in the corner, an icon button labelled Close by default. Shown while dismissible.',
      },
      {
        name: 'presentation',
        type: 'DialogPresentation',
        typeLink: '#dialog-presentation',
        default: `'${dialogDefaults.presentation}'`,
        description:
          'How it presents: centered, as a sheet from the bottom, or a sheet on small touch screens only. Decided each time it opens.',
      },
      {
        name: 'fullscreen',
        type: 'boolean',
        default: `${dialogDefaults.fullscreen}`,
        description: 'Fills the screen while it presents as a dialog.',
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
        default: `${dialogDefaults.dismissible}`,
        description:
          'Whether Escape, an outside press, a swipe and Android back close it. false also hides the close button. close() from the slots and the exposed methods always close it.',
      },
      {
        name: 'pending',
        type: 'boolean',
        default: `${dialogDefaults.pending}`,
        description:
          'Whether a task, like saving, is running. Blocks every close but the exposed methods: dismissals, the close button and close() from the slots.',
      },
      {
        name: 'modal',
        type: "boolean | 'trap-focus'",
        default: `${dialogDefaults.modal}`,
        description:
          'true makes the page inert, stops it scrolling and shows the backdrop. trap-focus only keeps Tab inside. false leaves the page usable.',
      },
      {
        name: 'closeOnOutsidePress',
        type: 'boolean',
        description: 'Whether pressing outside closes it. By default, unless modal is false.',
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
          'Keyboard shortcut that presses the trigger, like mod+shift+e. Sets aria-keyshortcuts on it.',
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
          'Where focus goes when it opens: the first focusable element, the dialog, nowhere, or a selector or element.',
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
        description: 'Keeps the closed dialog in the page, hidden, with its state.',
      },
      {
        name: 'persistentElements',
        type: '(string | Element)[] | (() => Element[])',
        description:
          'Elements or selectors that stay usable while it makes the page inert, like a chat launcher.',
      },
      {
        name: 'ui',
        type: 'DialogUi',
        typeLink: '#dialog-ui',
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
        type: '(open: boolean, details: DialogOpenChangeDetails) => void',
        description:
          'Runs before it opens or closes. details.reason says why, details.returnValue the value given to close(), and details.cancel() stops it.',
      },
      {
        name: 'openChangeComplete',
        type: '(open: boolean) => void',
        description: 'Runs once it has opened or closed, after the animation.',
      },
      {
        name: 'payloadChange',
        type: '(payload: unknown, details: DialogPayloadChangeDetails) => void',
        description:
          'Runs when open() shows a different payload. details.cancel() keeps the old one.',
      },
      {
        name: 'dismissAttempt',
        type: '(details: DialogDismissAttemptDetails) => void',
        description:
          'Runs when Escape, an outside press or a swipe tried to close it while dismissible is false or it is pending.',
      },
    ],
    slots: [
      {
        name: 'default',
        type: 'DialogTriggerContext',
        typeLink: '#dialog-trigger-context',
        description:
          'The trigger. Its first element gets the dialog attributes, listeners and ref, so put one element or component, not plain text. Leave it out to open the dialog from code.',
      },
      { name: 'icon', ...contextSlot, description: 'Replaces the icon.' },
      { name: 'label', ...contextSlot, description: 'Replaces label.' },
      { name: 'description', ...contextSlot, description: 'Replaces description.' },
      {
        name: 'content',
        ...contextSlot,
        description: 'The task, in the body, which scrolls when it is taller than the screen.',
      },
      {
        name: 'footer',
        ...contextSlot,
        description: 'Buttons under the body. Call close() from the slot props to close it.',
      },
      {
        name: 'close',
        ...contextSlot,
        description:
          'Replaces the close button. Its first element gets the close attributes and listeners. Shown while the dialog is dismissible.',
      },
    ],
    expose: [
      {
        name: 'open',
        type: '(options?) => Promise<{ reason, returnValue? }>',
        description:
          'Opens it, with options.payload, and resolves once it closes, with why and the value given to close().',
      },
      {
        name: 'setOpen',
        type: '(open: boolean, options?) => boolean',
        description: 'Opens or closes it. Returns false when the change is canceled or unchanged.',
      },
      {
        name: 'close',
        type: '(options?) => boolean',
        description: 'Closes it, with options.returnValue. Works even when not dismissible.',
      },
      { name: 'toggle', type: '(options?) => boolean', description: 'Opens or closes it.' },
      { name: 'isOpen', type: '() => boolean', description: 'Whether it is open.' },
      { name: 'focus', type: '() => void', description: 'Moves focus to the trigger.' },
      { name: 'getPayload', type: '() => unknown', description: 'The payload of the last open.' },
    ],
    types: [
      {
        name: 'DialogTriggerContext',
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
        name: 'DialogBackdropContext',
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
        name: 'DialogContext',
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
          {
            name: 'stack',
            type: 'number',
            description: 'How many dialogs opened inside it are open above it.',
          },
          {
            name: 'payload',
            type: 'unknown',
            description: 'The payload of the last open(), or undefined.',
          },
          { name: 'pending', type: 'boolean', description: 'Whether the pending prop is set.' },
          {
            name: 'presentation',
            type: "'dialog' | 'sheet'",
            description: 'How it presents this time it is open.',
          },
          {
            name: 'close',
            type: '(value?: string) => void',
            description: 'Closes it with that returnValue.',
          },
        ],
      },
      {
        name: 'DialogPresentation',
        type: dialogPresentations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'DialogUi',
        type: 'interface',
        ui: [
          {
            name: 'backdrop',
            type: '(state: DialogBackdropContext) => HTMLAttributes',
            typeLink: '#dialog-backdrop-context',
            kept: 'role, hidden',
          },
          {
            name: 'content',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: 'id, role, tabindex, style',
          },
          {
            name: 'header',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: '—',
          },
          {
            name: 'media',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: '—',
          },
          {
            name: 'icon',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: iconAttrsExclude.join(', '),
          },
          {
            name: 'label',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: 'id',
          },
          {
            name: 'description',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: 'id',
          },
          {
            name: 'body',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: '—',
          },
          {
            name: 'footer',
            type: '(state: DialogContext) => HTMLAttributes',
            typeLink: '#dialog-context',
            kept: '—',
          },
        ],
      },
    ],
  },
}

export default dialog
