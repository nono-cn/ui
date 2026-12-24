import {
  type ComponentDocConfig,
  type ExampleProps,
  type ExampleSlotContent,
  type ExampleState,
} from '@docs/config/component-docs'
import avatarImage from '@docs/assets/avatar.svg'
import {
  Avatar,
  Badge,
  Button,
  Icon,
  iconAttrsExclude,
  Item,
  itemDefaults,
  itemSizes,
  itemVariantNames,
} from '@nono/ui'

const elements = ['div', 'li', 'a', 'button']
const states = ['enabled', 'disabled', 'aria-disabled']

function element(state: ExampleState): ExampleProps {
  if (state.as === 'a') return { as: 'a', href: '#security' }
  if (state.as === 'button') return { as: 'button', type: 'button' }
  return { as: state.as! }
}

const text = {
  label: 'Quarterly report',
  description: 'Updated two hours ago by the finance team.',
} as const

const security = {
  label: 'Security',
  description: 'Passwords, two-step verification and active sessions.',
  icon: 'lock',
  variant: 'outline',
} as const

const actions: ExampleSlotContent[] = [
  {
    slot: 'actions',
    name: 'Button',
    component: Button,
    props: { label: 'Share', size: 'sm', variant: 'outline', color: 'neutral' },
  },
]

const chevron: ExampleSlotContent[] = [
  {
    slot: 'actions',
    name: 'Icon',
    component: Icon,
    props: { name: 'chevronRight', size: 'sm', class: 'text-muted-foreground' },
  },
]

const avatar: ExampleSlotContent[] = [
  {
    slot: 'media',
    name: 'Avatar',
    component: Avatar,
    props: { image: avatarImage, text: 'AL' },
  },
]

const item: ComponentDocConfig = {
  slug: 'item',
  title: 'Item',
  description:
    'A row with media, a label and description, and actions, for lists of files, people, settings or links.',
  component: Item,
  slot: actions,
  snapshots: { cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2', preview: 'w-full' },
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the icon, label and description as props, and put buttons or menus in the actions slot.',
      props: () => ({ ...text, icon: 'fileText', variant: 'outline' }),
    },
  ],
  examples: [
    {
      title: 'Variant',
      description:
        'Plain has no frame, for rows inside a list or a card. Outline draws a border, soft gives it a muted background and subtle both.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: itemVariantNames,
          default: 'outline',
        },
      ],
      props: (state) => ({ ...text, icon: 'fileText', variant: state.variant! }),
    },
    {
      title: 'Size',
      description: 'Adjust the padding, the gaps, the text and the media.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: itemSizes,
          default: itemDefaults.size,
        },
      ],
      props: (state) => ({ ...text, icon: 'fileText', variant: 'outline', size: state.size! }),
    },
    {
      title: 'Media',
      description:
        'The icon prop shows an icon in a tile. For anything else, such as an Avatar or an image, use the media slot, which replaces the icon.',
      props: () => ({
        label: 'Ada Lovelace',
        description: 'ada@example.com',
        variant: 'outline',
      }),
      slot: avatar,
    },
    {
      title: 'Content',
      description: 'The default slot goes under the description, for details such as a status.',
      props: () => ({ ...text, icon: 'fileText', variant: 'outline' }),
      slot: [
        {
          name: 'Badge',
          component: Badge,
          props: { label: 'In review', size: 'sm', class: 'mt-1 w-fit' },
        },
        ...actions,
      ],
    },
    {
      title: 'Element',
      description:
        'Render the root as another element or component with as, such as li inside a list, or a and RouterLink to make the whole row a link. Attributes such as href or to reach it, and a link or a button gets hover and focus styles.',
      controls: [{ key: 'as', label: 'As', type: 'select', options: elements, default: 'a' }],
      props: (state) => ({ ...security, ...element(state) }),
      slot: chevron,
    },
    {
      title: 'Disabled',
      description:
        'Both disabled and aria-disabled fade a row that is a button, but aria-disabled keeps it focusable and does not stop the click, so ignore it in the listener.',
      controls: [
        { key: 'state', label: 'State', type: 'select', options: states, default: 'disabled' },
      ],
      props: (state) => ({
        ...security,
        as: 'button',
        type: 'button',
        ...(state.state === 'disabled' && { disabled: true }),
        ...(state.state === 'aria-disabled' && { 'aria-disabled': 'true' }),
      }),
      slot: chevron,
    },
    {
      title: 'Customize nodes',
      description: 'Pass attributes to each node with ui.',
      props: () => ({
        ...text,
        icon: 'fileText',
        variant: 'outline',
        ui: {
          media: () => ({ class: 'rounded-full' }),
          description: () => ({ class: 'line-clamp-1' }),
        },
      }),
      slot: actions,
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Item renders native divs, and the root as the element given with as. Attributes passed to Item reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['div', 'Root', 'Block element with no role, or the element given with as.'],
          ['aria-hidden="true"', 'Icon', 'The icon is decorative.'],
        ],
      },
    },
    {
      title: 'Clickable rows',
      description:
        'When the root is a link or a button, the whole row is one control, named by all its text. A link or a button cannot contain other controls, so leave the actions slot for static content, such as a chevron, and put buttons or menus in a row that is not itself a link or a button.',
    },
    {
      title: 'Disabled rows',
      description:
        'disabled only works on a button, which then takes no focus. aria-disabled="true" also works on a link and keeps the focus, so screen readers can find it, but it only changes the look: ignore the press yourself.',
    },
    {
      title: 'Naming',
      description:
        'A row that is a link or a button is named by its label and description together. For a shorter name, pass aria-label. Give icon-only buttons in the actions slot an aria-label.',
    },
    {
      title: 'Headings',
      description:
        'The label is not a heading, since only the page knows the right level. When it should be one, pass role="heading" and aria-level with ui.label.',
    },
  ],
  api: {
    props: [
      { name: 'label', type: 'string', description: 'Title of the row.' },
      {
        name: 'description',
        type: 'string',
        description: 'Text under the label, up to two lines.',
      },
      {
        name: 'icon',
        type: 'IconName',
        description: 'Icon in a tile at the start; the media slot replaces it.',
      },
      {
        name: 'variant',
        type: 'ItemVariant',
        typeLink: '#item-variant',
        default: `'${itemDefaults.variant}'`,
        description: 'Frame and background of the row.',
      },
      {
        name: 'size',
        type: 'ItemSize',
        typeLink: '#item-size',
        default: `'${itemDefaults.size}'`,
        description: 'Padding, gaps, text and media size.',
      },
      {
        name: 'as',
        type: 'string | Component',
        default: `'${itemDefaults.as}'`,
        description:
          'Element or component of the root, such as li, a or RouterLink. Its attributes, such as href or to, are passed to Item.',
      },
      {
        name: 'ui',
        type: 'ItemUi',
        typeLink: '#item-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'Content under the description.',
      },
      {
        name: 'media',
        type: '-',
        description: 'Content at the start, such as an Avatar or an image; replaces the icon.',
      },
      {
        name: 'label',
        type: '-',
        description: 'Label content; replaces the label text.',
      },
      {
        name: 'description',
        type: '-',
        description: 'Description content; replaces the description text.',
      },
      {
        name: 'actions',
        type: '-',
        description:
          'Content at the end, such as buttons, a menu or a chevron. Keep it static when the root is a link or a button.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'ItemVariant',
        type: itemVariantNames.map((variant) => `'${variant}'`).join(' | '),
      },
      { name: 'ItemSize', type: itemSizes.map((size) => `'${size}'`).join(' | ') },
      {
        name: 'ItemUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'media', type: '() => HTMLAttributes', kept: '—' },
          { name: 'icon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
          { name: 'content', type: '() => HTMLAttributes', kept: '—' },
          { name: 'label', type: '() => HTMLAttributes', kept: '—' },
          { name: 'description', type: '() => HTMLAttributes', kept: '—' },
          { name: 'actions', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default item
