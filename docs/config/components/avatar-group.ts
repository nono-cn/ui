import {
  withSource,
  type ComponentDocConfig,
  type ExampleProps,
  type ExampleSlotContent,
} from '@docs/config/component-docs'
import avatarImage from '@docs/assets/avatar.svg'
import { exampleColors } from '@docs/config/colors'
import {
  Avatar,
  AvatarGroup,
  avatarGroupDefaults,
  avatarGroupSizes,
  avatarVariantNames,
} from '@nono/ui'

const people = [
  { label: 'Ada Lovelace', text: 'AL', color: 'primary' },
  { label: 'Grace Hopper', text: 'GH', color: 'success' },
  { label: 'Alan Turing', text: 'AT', color: 'warning' },
  { label: 'Katherine Johnson', text: 'KJ', color: 'info' },
  { label: 'Linus Torvalds', text: 'LT', color: 'error' },
]

const avatars: ExampleSlotContent[] = people.map(({ label, text, color }, index) => ({
  name: 'Avatar',
  component: Avatar,
  props: {
    'aria-label': label,
    text,
    color,
    ...(index === 0 ? { image: avatarImage } : {}),
  },
}))

const plainAvatars: ExampleSlotContent[] = people.map(({ label, text }) => ({
  name: 'Avatar',
  component: Avatar,
  props: { 'aria-label': label, text },
}))

const maxOptions = ['0', '1', '2', '3', '4', 'none']

function max(state: Record<string, string>): ExampleProps {
  return state.max === 'none' ? {} : { max: Number(state.max) }
}

const overflowContext = {
  type: 'AvatarGroupOverflowContext',
  typeLink: '#avatar-group-overflow-context',
}

const avatarGroup: ComponentDocConfig = {
  slug: 'avatar-group',
  title: 'AvatarGroup',
  description: 'Stacks avatars in an overlapping row, with a count for the ones that do not fit.',
  component: AvatarGroup,
  slot: avatars,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put Avatar components in the default slot. They overlap, take the group size and get a ring in the page background so each one stays apart.',
      props: () => ({ 'aria-label': 'Project members' }),
    },
  ],
  examples: [
    {
      title: 'Max',
      description:
        'Show at most max avatars. The rest turn into one avatar with their count, like +3.',
      controls: [{ key: 'max', label: 'Max', type: 'select', options: maxOptions, default: '3' }],
      props: (state) => ({ 'aria-label': 'Project members', ...max(state) }),
    },
    {
      title: 'Variant and color',
      description:
        'Set the variant and color of every avatar at once, the count included. An Avatar with its own variant or color keeps it.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: avatarVariantNames,
          default: avatarGroupDefaults.variant,
        },
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: avatarGroupDefaults.color,
        },
      ],
      props: (state) => ({
        'aria-label': 'Project members',
        variant: state.variant!,
        color: state.color!,
        max: 3,
      }),
      slot: plainAvatars,
    },
    {
      title: 'Size',
      description: 'Set the size of every avatar at once, the count included.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: avatarGroupSizes,
          default: avatarGroupDefaults.size,
        },
      ],
      props: (state) => ({ 'aria-label': 'Project members', size: state.size!, max: 3 }),
    },
    {
      title: 'Count label',
      description:
        'The count avatar is named "3 more". Return another aria-label from ui.overflow, which receives the count, to translate it.',
      props: () => ({
        'aria-label': 'Miembros del proyecto',
        max: 2,
        ui: withSource("{ overflow: ({ count }) => ({ 'aria-label': `${count} más` }) }", {
          overflow: ({ count }: { count: number }) => ({ 'aria-label': `${count} más` }),
        }),
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'AvatarGroup renders a div with role="group" around the avatars. Attributes passed to AvatarGroup reach that div.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          [
            'role="group"',
            'Root',
            'Groups the avatars, named by aria-label. Pass role="none" when the group needs no name.',
          ],
          [
            'role="img"',
            'Avatar and count',
            'Each avatar with an aria-label is announced as one image named by it. Without one, it is hidden.',
          ],
          [
            'aria-label',
            'Count',
            'The number of hidden avatars, like "3 more"; ui.overflow can replace it.',
          ],
        ],
      },
    },
    {
      title: 'Names',
      description:
        'Name the group with aria-label, like "Project members", and every avatar with its person, with aria-label on each Avatar. The count avatar only says how many are hidden, so when people need to know who they are, list them somewhere they can reach, such as a popover behind the overflow slot.',
    },
    {
      title: 'Order',
      description:
        'Avatars keep the order they are given, which is the order screen readers read. Each one overlaps the one before it.',
    },
  ],
  api: {
    props: [
      {
        name: 'max',
        type: 'number',
        description:
          'Most avatars to show. The rest turn into one count avatar. Without it, every avatar shows.',
      },
      {
        name: 'variant',
        type: 'AvatarVariant',
        typeLink: '#avatar-variant',
        default: `'${avatarGroupDefaults.variant}'`,
        description:
          'Default variant of every Avatar inside, the count included. An Avatar with its own variant keeps it.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${avatarGroupDefaults.color}'`,
        description:
          'Default color of every Avatar inside, the count included: a theme token or your own. An Avatar with its own color keeps it.',
      },
      {
        name: 'size',
        type: 'AvatarGroupSize',
        typeLink: '#avatar-group-size',
        default: `'${avatarGroupDefaults.size}'`,
        description:
          'Size of every Avatar inside, the count included, and of their overlap and ring. Their own size is ignored.',
      },
      {
        name: 'ui',
        type: 'AvatarGroupUi',
        typeLink: '#avatar-group-ui',
        description: 'HTML attributes for the root and the count avatar.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'The Avatar components to stack. max counts them.',
      },
      {
        name: 'overflow',
        ...overflowContext,
        description: 'Replaces the count avatar, for example with a button that lists the rest.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'AvatarGroupOverflowContext',
        type: 'interface',
        fields: [
          { name: 'count', type: 'number', description: 'How many avatars max leaves out.' },
        ],
      },
      {
        name: 'AvatarGroupSize',
        type: avatarGroupSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'AvatarGroupUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          {
            name: 'overflow',
            type: '(state: AvatarGroupOverflowContext) => HTMLAttributes',
            typeLink: '#avatar-group-overflow-context',
            kept: '—',
          },
        ],
      },
    ],
  },
}

export default avatarGroup
