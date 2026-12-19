import {
  type ComponentDocConfig,
  type ExampleProps,
  type ExampleState,
} from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import {
  Alert,
  alertDefaults,
  alertRootAttrsExclude,
  alertVariantNames,
  iconAttrsExclude,
  iconNames,
} from '@nono/ui'

const booleans = ['false', 'true']
const icons = ['none', ...iconNames]
const label = 'Heads up!'
const description = 'You can add components to your app using the CLI.'

function icon(state: ExampleState): ExampleProps {
  return state.icon && state.icon !== 'none' ? { icon: state.icon } : {}
}

const alert: ComponentDocConfig = {
  slug: 'alert',
  title: 'Alert',
  description: 'Communicates important information, statuses and actions within an interface.',
  component: Alert,
  snapshots: { cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2', preview: 'w-full' },
  usage: [
    {
      title: 'Basic usage',
      description: 'Show a title with label and supporting text with description.',
      props: () => ({ label, description }),
    },
  ],
  examples: [
    {
      title: 'Icon',
      description: 'Choose the leading icon displayed in the alert.',
      controls: [{ key: 'icon', label: 'Icon', type: 'select', options: icons, default: 'info' }],
      props: (state) => ({ label, description, ...icon(state) }),
    },
    {
      title: 'Variant',
      description: 'Choose how much visual weight the alert has.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: alertVariantNames,
          default: alertDefaults.variant,
        },
      ],
      props: (state) => ({ label, description, icon: 'info', variant: state.variant! }),
    },
    {
      title: 'Color',
      description: 'Choose a palette token or a custom one.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: alertDefaults.color,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: alertVariantNames,
          default: alertDefaults.variant,
        },
      ],
      props: (state) => ({
        label,
        description,
        icon: 'info',
        color: state.color!,
        variant: state.variant!,
      }),
    },
    {
      title: 'Closable',
      description:
        'Show a close button that hides the alert and emits close. Reset brings it back.',
      controls: [
        {
          key: 'closable',
          label: 'Closable',
          type: 'select',
          options: booleans,
          default: 'true',
        },
      ],
      props: (state) => ({ label, description, icon: 'info', closable: state.closable === 'true' }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'An alert is announced as soon as it appears. Pass role="status" to announce it without interrupting, or role="none" for purely visual content. Attributes passed to Alert reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['role="alert"', 'Root', 'Default. Announces the content immediately.'],
          ['role="status"', 'Root', 'Announces the content when the screen reader is idle.'],
          ['role="none"', 'Root', 'Not announced.'],
          [
            'aria-label',
            'Close button',
            '"Close" in the locale from provideLocale, also when closeButton has a label; closeButton.ui.root overrides it.',
          ],
          ['aria-hidden="true"', 'Icon', 'The icon is decorative.'],
        ],
      },
    },
    {
      title: 'Keyboard',
      description: 'Only a closable alert has something to focus.',
      table: {
        columns: ['Key', 'Action'],
        rows: [
          ['Tab', 'Moves focus to the close button.'],
          ['Space, Enter', 'Closes the alert.'],
        ],
      },
    },
    {
      title: 'Focus after closing',
      description:
        'Closing removes the alert, so focus would fall back to the page. When it can be closed from the keyboard, set finalFocus to the element where the person should continue.',
    },
    {
      title: 'Meaning',
      description:
        'Do not rely on color alone to communicate meaning: say it in the label or description. Give informative custom icons an accessible name, and keep custom close controls named.',
    },
  ],
  api: {
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether it is shown, for v-model:open. Without it, it starts shown.',
      },
      { name: 'label', type: 'string', description: 'Short title on the first line.' },
      { name: 'description', type: 'string', description: 'Supporting text below the label.' },
      {
        name: 'icon',
        type: 'IconName',
        description: 'Icon at the start; the icon slot replaces it.',
      },
      {
        name: 'variant',
        type: 'AlertVariant',
        typeLink: '#alert-variant',
        default: `'${alertDefaults.variant}'`,
        description: 'Visual weight of the alert.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${alertDefaults.color}'`,
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom).',
      },
      {
        name: 'closable',
        type: 'boolean',
        default: String(alertDefaults.closable),
        description: 'Shows the close button, or the close slot.',
      },
      {
        name: 'closeButton',
        type: 'ButtonProps',
        typeLink: '/components/button#props',
        description:
          'Props of the close Button, over the defaults (xs, full radius, the alert variant and color, x icon). Its accessible name is always "Close" in the locale from provideLocale, unless closeButton.ui.root returns an aria-label; the rest of closeButton.ui is kept.',
      },
      {
        name: 'finalFocus',
        type: 'AlertFinalFocus',
        typeLink: '#alert-final-focus',
        default: "'none'",
        description:
          'Where focus goes when the alert closes while focus is inside it and nothing else took it: a CSS selector, an element, or a function that returns one. With none, focus falls back to the page.',
      },
      {
        name: 'ui',
        type: 'AlertUi',
        typeLink: '#alert-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'update:open',
        type: '(open: boolean) => void',
        description: 'Runs when it shows or hides from inside. Not when the change is canceled.',
      },
      {
        name: 'close',
        type: '[details: AlertCloseDetails]',
        typeLink: '#alert-close-details',
        description:
          'Emitted when the alert closes from the button, the close slot or close and setOpen of its expose, with why and the event behind it. Not emitted when open is set to false.',
      },
    ],
    slots: [
      {
        name: 'icon',
        type: '-',
        description: 'Content at the start; overrides the icon fallback.',
      },
      { name: 'label', type: '-', description: 'Title content; overrides the label fallback.' },
      {
        name: 'description',
        type: '-',
        description: 'Description content; overrides the description fallback.',
      },
      {
        name: 'close',
        type: `{
  close: () => void
}`,
        typePre: true,
        description: 'Close control. Receives close, which hides the alert and emits close.',
      },
    ],
    expose: [
      { name: 'open', type: '(options?) => boolean', description: 'Shows it again.' },
      {
        name: 'close',
        type: '(options?) => boolean',
        description:
          'Hides it and emits close. Returns false when the change is canceled or unchanged.',
      },
      {
        name: 'setOpen',
        type: '(open: boolean, options?) => boolean',
        description: 'Shows or hides it. Returns false when the change is canceled or unchanged.',
      },
      { name: 'isOpen', type: '() => boolean', description: 'Whether it is shown.' },
    ],
    types: [
      {
        name: 'AlertVariant',
        type: alertVariantNames.map((variant) => `'${variant}'`).join(' | '),
      },
      {
        name: 'AlertUi',
        type: 'interface',
        ui: [
          {
            name: 'root',
            type: '() => HTMLAttributes',
            kept: alertRootAttrsExclude.join(', '),
          },
          { name: 'leading', type: '() => HTMLAttributes', kept: '—' },
          { name: 'icon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
          { name: 'label', type: '() => HTMLAttributes', kept: '—' },
          { name: 'description', type: '() => HTMLAttributes', kept: '—' },
          { name: 'action', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
      {
        name: 'AlertFinalFocus',
        type: "'none' | string | HTMLElement | (() => HTMLElement | null | undefined)",
      },
      {
        name: 'AlertOpenChangeReason',
        type: "'close-press' | 'imperative'",
      },
      {
        name: 'AlertCloseDetails',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: 'AlertOpenChangeReason',
            typeLink: '#alert-open-change-reason',
            description:
              'close-press from the close button or the close slot, imperative from the expose unless it passes another.',
          },
          {
            name: 'event',
            type: 'Event',
            description:
              'The DOM event behind it, like the click on the close button. Undefined from the expose unless it passes one.',
          },
        ],
      },
      {
        name: 'AlertExpose',
        type: "Pick<AlertController, 'open' | 'close' | 'setOpen' | 'isOpen'>",
      },
    ],
  },
}

export default alert
