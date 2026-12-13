import { type ComponentDocConfig } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import { Avatar, Chip, chipDefaults, chipPositions, chipSizes, Icon } from '@nono/ui'

const booleans = ['false', 'true']

const avatar = {
  name: 'Avatar',
  component: Avatar,
  props: { 'aria-label': 'Ada Lovelace', text: 'AL', size: 'lg' },
}

const chip: ComponentDocConfig = {
  slug: 'chip',
  title: 'Chip',
  description: 'Puts a dot, a number or an icon on the corner of another element.',
  component: Chip,
  slot: avatar,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Wrap the element the indicator belongs to. The chip sits on its top-right corner.',
      props: () => ({}),
    },
    {
      title: 'Text',
      description:
        'Pass a number or a short text, such as 99+. The indicator grows to fit it. A 0 is shown: use show to hide it.',
      props: () => ({ text: 3, color: 'error' }),
    },
    {
      title: 'Icon',
      description: 'Put an icon or any other content in the indicator slot.',
      props: () => ({ color: 'success', position: 'bottom-right' }),
      slot: [
        avatar,
        {
          slot: 'indicator',
          name: 'Icon',
          component: Icon,
          props: { name: 'check', size: 'xs', class: 'size-[1em]' },
        },
      ],
    },
  ],
  examples: [
    {
      title: 'Color',
      description: 'Choose a palette token or a custom one.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: chipDefaults.color,
        },
      ],
      props: (state) => ({ color: state.color! }),
    },
    {
      title: 'Size',
      description:
        'Choose the size of the indicator. With text it is taller than the dot of the same size, so it can be read.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: chipSizes,
          default: chipDefaults.size,
        },
        {
          key: 'text',
          label: 'Text',
          type: 'select',
          options: ['none', '3', '99+'],
          default: 'none',
        },
      ],
      props: (state) => ({
        size: state.size!,
        ...(state.text !== 'none' && { text: state.text! }),
      }),
    },
    {
      title: 'Position',
      description: 'Choose the corner where the indicator appears.',
      controls: [
        {
          key: 'position',
          label: 'Position',
          type: 'select',
          options: chipPositions,
          default: chipDefaults.position,
        },
      ],
      props: (state) => ({ position: state.position! }),
    },
    {
      title: 'Show',
      description: 'Hide the indicator without removing the content it wraps.',
      controls: [
        {
          key: 'show',
          label: 'Show',
          type: 'select',
          options: booleans,
          default: String(chipDefaults.show),
        },
      ],
      props: (state) => ({ show: state.show === 'true' }),
    },
    {
      title: 'Inset',
      description:
        'Keep the indicator inside the corner instead of centering it on the edge, which suits round elements.',
      controls: [
        {
          key: 'inset',
          label: 'Inset',
          type: 'select',
          options: booleans,
          default: String(chipDefaults.inset),
        },
      ],
      props: (state) => ({ inset: state.inset === 'true' }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Without text the indicator is a purely visual dot: it has no role or name, so assistive technology does not notice it. Its text, or what you put in its slot, is read after the element it decorates. Attributes passed to Chip reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['div', 'Root', 'Generic container for the content and the indicator.'],
          ['div', 'Content', 'Generic container that wraps the default slot.'],
          ['span', 'Indicator', 'Holds the text or the indicator slot.'],
        ],
      },
    },
    {
      title: 'Communicating the status',
      description:
        'When the indicator means something, such as unread messages, say it on the element it decorates, for example with aria-label="Inbox, 3 unread" on the button. A number alone has no meaning, so hide it with aria-hidden in ui.indicator when the element already says it. Do not rely on color or size alone.',
    },
  ],
  api: {
    props: [
      {
        name: 'text',
        type: 'string | number',
        description: 'Text of the indicator, such as a count. Without it, the indicator is a dot.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${chipDefaults.color}'`,
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom).',
      },
      {
        name: 'size',
        type: 'ChipSize',
        typeLink: '#chip-size',
        default: `'${chipDefaults.size}'`,
        description: 'Size of the indicator.',
      },
      {
        name: 'position',
        type: 'ChipPosition',
        typeLink: '#chip-position',
        default: `'${chipDefaults.position}'`,
        description: 'Corner where the indicator sits.',
      },
      {
        name: 'show',
        type: 'boolean',
        default: String(chipDefaults.show),
        description: 'Whether the indicator is rendered. When false it is removed from the page.',
      },
      {
        name: 'inset',
        type: 'boolean',
        default: String(chipDefaults.inset),
        description: 'Keeps the indicator inside the corner instead of centering it on the edge.',
      },
      {
        name: 'ui',
        type: 'ChipUi',
        typeLink: '#chip-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      { name: 'default', type: '-', description: 'Element the indicator sits over.' },
      {
        name: 'indicator',
        type: '-',
        description: 'Content of the indicator, such as an icon; overrides the text.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'ChipSize',
        type: chipSizes.map((size) => `'${size}'`).join(' | '),
      },
      {
        name: 'ChipPosition',
        type: chipPositions.map((position) => `'${position}'`).join(' | '),
      },
      {
        name: 'ChipUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'content', type: '() => HTMLAttributes', kept: '—' },
          { name: 'indicator', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default chip
