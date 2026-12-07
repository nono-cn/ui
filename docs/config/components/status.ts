import { type ComponentDocConfig } from '@docs/config/component-docs'
import { iconNames, Status, statusDefaults, statusSizes, themeColors } from '@nono/ui'

const booleans = ['false', 'true']

const status: ComponentDocConfig = {
  slug: 'status',
  title: 'Status',
  description: 'A colored dot that shows the state of something, such as online or degraded.',
  component: Status,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pick a color for the state. Put visible text next to the dot to say what it means.',
      props: () => ({ color: 'success' }),
    },
  ],
  examples: [
    {
      title: 'Color',
      description: 'Choose a palette token or use a hexadecimal color.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: [...themeColors, 'custom'],
          default: statusDefaults.color,
        },
        {
          key: 'custom',
          label: 'Custom color',
          type: 'color',
          default: '#6366f1',
          visible: (state) => state.color === 'custom',
        },
      ],
      props: (state) => ({ color: state.color === 'custom' ? state.custom! : state.color! }),
    },
    {
      title: 'Size',
      description: 'Choose the size of the dot.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: statusSizes,
          default: statusDefaults.size,
        },
      ],
      props: (state) => ({ color: 'info', size: state.size! }),
    },
    {
      title: 'Pulse',
      description: 'Add a ring that pulses around the dot, for live or ongoing states.',
      controls: [
        {
          key: 'pulse',
          label: 'Pulse',
          type: 'select',
          options: booleans,
          default: 'true',
        },
      ],
      props: (state) => ({ color: 'success', pulse: state.pulse === 'true' }),
    },
    {
      title: 'Icon',
      description: 'Show an icon inside the dot. It suits the larger sizes.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: iconNames,
          default: 'plus',
        },
      ],
      props: (state) => ({ color: 'primary', size: 'xl', icon: state.icon! }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description: 'The dot is decorative by default. Attributes passed to Status reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['span', 'Root', 'Inline element that draws the dot.'],
          [
            'aria-hidden="true"',
            'Root',
            'Hides the dot from assistive technology. It is dropped when you pass aria-label or aria-labelledby, and you can pass another value.',
          ],
          [
            'role="img"',
            'Root',
            'Set instead of aria-hidden when you pass aria-label or aria-labelledby, so the name is announced. You can pass another value.',
          ],
        ],
      },
    },
    {
      title: 'Communicating the status',
      description:
        'Prefer visible text next to the dot, such as "Online". When there is no text, name the dot with aria-label="Online". Do not rely on color alone.',
    },
  ],
  api: {
    props: [
      {
        name: 'color',
        type: 'string',
        default: `'${statusDefaults.color}'`,
        description:
          'Theme token such as success or error, a custom token, or a CSS color such as #6366f1.',
      },
      {
        name: 'size',
        type: 'StatusSize',
        typeLink: '#status-size',
        default: `'${statusDefaults.size}'`,
        description: 'Size of the dot.',
      },
      {
        name: 'pulse',
        type: 'boolean',
        default: String(statusDefaults.pulse),
        description: 'Adds a ring that pulses around the dot.',
      },
      { name: 'icon', type: 'IconName', description: 'Icon inside the dot.' },
      {
        name: 'ui',
        type: 'StatusUi',
        typeLink: '#status-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'Content inside the dot; overrides the icon fallback.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'StatusSize',
        type: statusSizes.map((size) => `'${size}'`).join(' | '),
      },
      {
        name: 'StatusUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'ping', type: '() => HTMLAttributes', kept: '—' },
          { name: 'icon', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default status
