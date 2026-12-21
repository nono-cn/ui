import { type ComponentDocConfig, type ExampleState } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import {
  Button,
  buttonDefaults,
  buttonSizes,
  buttonVariantNames,
  iconAttrsExclude,
  iconNames,
} from '@nono/ui'

const icons = ['none', ...iconNames]
const booleans = ['false', 'true']

function icon(state: ExampleState, key: string) {
  return state[key] && state[key] !== 'none' ? { [key]: state[key] } : {}
}

function flag(state: ExampleState, key: string) {
  return state[key] === 'true' ? { [key]: true } : {}
}

const button: ComponentDocConfig = {
  slug: 'button',
  title: 'Button',
  description: 'Runs an action, shows that it is working, and stays reachable when disabled.',
  component: Button,
  usage: [
    {
      title: 'Basic usage',
      description: 'Pass the text to show with the label prop, or put it in the default slot.',
      props: () => ({ label: 'Button' }),
    },
  ],
  examples: [
    {
      title: 'Variant',
      description: 'Choose how much visual weight the button has.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: buttonVariantNames,
          default: buttonDefaults.variant,
        },
      ],
      props: (state) => ({ label: 'Button', variant: state.variant! }),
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
          default: buttonDefaults.color,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: buttonVariantNames,
          default: buttonDefaults.variant,
        },
      ],
      props: (state) => ({
        label: 'Button',
        color: state.color!,
        variant: state.variant!,
      }),
    },
    {
      title: 'Size',
      description: 'Adjust the height, padding and text size. Icons follow the button size.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: buttonSizes,
          default: buttonDefaults.size,
        },
      ],
      props: (state) => ({ label: 'Button', icon: 'plus', size: state.size! }),
    },
    {
      title: 'Icons',
      description: 'Place an icon before or after the label.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: icons,
          default: 'plus',
        },
        {
          key: 'trailingIcon',
          label: 'Trailing icon',
          type: 'select',
          options: icons,
          default: 'none',
        },
      ],
      props: (state) => ({
        label: 'Button',
        ...icon(state, 'icon'),
        ...icon(state, 'trailingIcon'),
      }),
    },
    {
      title: 'Icon only',
      description:
        'Without a label the button turns square. Its size follows the size prop, and it needs an aria-label.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: buttonSizes,
          default: buttonDefaults.size,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: buttonVariantNames,
          default: buttonDefaults.variant,
        },
      ],
      props: (state) => ({
        icon: 'plus',
        'aria-label': 'Add',
        size: state.size!,
        variant: state.variant!,
      }),
    },
    {
      title: 'Block',
      description: 'Stretch the button to the full width of its container.',
      controls: [
        { key: 'block', label: 'Block', type: 'select', options: booleans, default: 'true' },
      ],
      props: (state) => ({ label: 'Button', ...flag(state, 'block') }),
    },
    {
      title: 'Pending',
      description:
        'When onClick returns a Promise, the button is pending until it settles: it shows a loading icon, ignores presses and keeps focus.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: icons,
          default: 'save',
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: buttonVariantNames,
          default: buttonDefaults.variant,
        },
      ],
      props: (state) => ({
        label: 'Save',
        pendingAnnouncement: 'Saving',
        variant: state.variant!,
        ...icon(state, 'icon'),
      }),
      handlers: [
        {
          event: 'onClick',
          name: 'save',
          source: 'const save = () => new Promise((resolve) => setTimeout(resolve, 2000))',
          handler: () => new Promise((resolve) => setTimeout(resolve, 2000)),
        },
      ],
    },
    {
      title: 'Disabled',
      description:
        'Disable the button to stop presses. With focusableWhenDisabled it stays in the tab order.',
      controls: [
        {
          key: 'focusableWhenDisabled',
          label: 'Focusable when disabled',
          type: 'select',
          options: booleans,
          default: 'false',
        },
      ],
      props: (state) => ({
        label: 'Button',
        disabled: true,
        ...flag(state, 'focusableWhenDisabled'),
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Button renders a native button through ui-sdk. Attributes passed to Button reach that element.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['button', 'Root', 'Native button element, type="button" by default.'],
          [
            'aria-busy="true"',
            'Root',
            'Set while the Promise onClick returned runs. The button also sets aria-disabled and keeps focus.',
          ],
          [
            'aria-disabled="true"',
            'Root',
            'Set while pending, and instead of the native disabled attribute when focusableWhenDisabled is set.',
          ],
        ],
      },
    },
    {
      title: 'Icon-only buttons',
      description:
        'A button with an icon size has no visible text, so give it an accessible name with aria-label or aria-labelledby.',
    },
    {
      title: 'Pending buttons',
      description:
        'After one second pending, the button announces pendingAnnouncement, Loading by default, through a polite live region. Keep the label while it waits: the loading icon shows progress and the announcement tells assistive technology.',
    },
  ],
  api: {
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Text of the button. The default slot replaces it.',
      },
      {
        name: 'variant',
        type: 'ButtonVariant',
        typeLink: '#button-variant',
        default: `'${buttonDefaults.variant}'`,
        description: 'Visual weight of the button.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${buttonDefaults.color}'`,
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom).',
      },
      {
        name: 'size',
        type: 'ButtonSize',
        typeLink: '#button-size',
        default: `'${buttonDefaults.size}'`,
        description:
          'Height, padding and text size. Ignored inside a ButtonGroup, which sets the size of its buttons.',
      },
      { name: 'icon', type: 'IconName', description: 'Icon before the label.' },
      { name: 'trailingIcon', type: 'IconName', description: 'Icon after the label.' },
      { name: 'block', type: 'boolean', default: 'false', description: 'Takes the full width.' },
      {
        name: 'square',
        type: 'boolean',
        description:
          'Makes the button as wide as it is tall, for a single icon or a one-character label. On by default when it has an icon and no label or default slot.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Stops presses and removes the button from the tab order.',
      },
      {
        name: 'focusableWhenDisabled',
        type: 'boolean',
        default: 'false',
        description: 'Keeps a disabled button focusable with aria-disabled instead of disabled.',
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        default: "'button'",
        description: 'What the button does in a form.',
      },
      {
        name: 'onClick',
        type: '(event: MouseEvent, details: ButtonClickDetails) => unknown',
        typeLink: '#button-click-details',
        description:
          'Runs when the button is pressed. A returned Promise makes it pending until it settles: it shows the loading icon, ignores presses and keeps focus, with aria-busy and aria-disabled.',
      },
      {
        name: 'pendingAnnouncement',
        type: 'string',
        default: "'Loading'",
        description:
          'What screen readers hear once the button has been pending for a second. An empty string says nothing.',
      },
      {
        name: 'ui',
        type: 'ButtonUi',
        typeLink: '#button-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'Content of the label node; replaces the label text.',
      },
      {
        name: 'leading',
        type: '-',
        description: 'Content displayed before the label; overrides the icon fallback.',
      },
      {
        name: 'loading',
        type: '-',
        description:
          'Content displayed before the label while the Promise onClick returned runs, in place of the leading content; overrides the loading icon.',
      },
      {
        name: 'trailing',
        type: '-',
        description: 'Content displayed after the label; overrides the trailingIcon fallback.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'ButtonVariant',
        type: buttonVariantNames.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'ButtonSize',
        type: buttonSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'ButtonUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'leading', type: '() => HTMLAttributes', kept: '—' },
          { name: 'icon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
          { name: 'label', type: '() => HTMLAttributes', kept: '—' },
          { name: 'trailing', type: '() => HTMLAttributes', kept: '—' },
          { name: 'trailingIcon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
          { name: 'loadingIcon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
        ],
      },
      {
        name: 'ButtonClickDetails',
        type: 'interface',
        fields: [
          {
            name: 'source',
            type: 'ChangeSource',
            description:
              'How the button was pressed: mouse, touch, pen, keyboard, virtual, agent or programmatic.',
          },
        ],
      },
    ],
  },
}

export default button
