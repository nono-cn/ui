import {
  type ComponentDocConfig,
  type ExampleProps,
  type ExampleState,
} from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import avatarImage from '@docs/assets/avatar.svg'
import {
  Avatar,
  avatarDefaults,
  avatarImageAttrsExclude,
  avatarSizes,
  avatarVariantNames,
  iconAttrsExclude,
  iconNames,
} from '@nono/ui'

const sources = ['image', 'broken', 'none']
const elements = ['span', 'a', 'button']
const disabledStates = ['none', 'disabled', 'aria-disabled']

function source(state: ExampleState): ExampleProps {
  if (state.source === 'image') return { image: avatarImage }
  if (state.source === 'broken') return { image: '/missing-avatar.png' }
  return {}
}

function element(state: ExampleState): ExampleProps {
  if (state.as === 'a') return { as: 'a', href: '#' }
  if (state.as === 'button') return { as: 'button', type: 'button' }
  return {}
}

function disabled(state: ExampleState): ExampleProps {
  if (state.disabled === 'disabled') return { disabled: true }
  if (state.disabled === 'aria-disabled') return { 'aria-disabled': 'true' }
  return {}
}

const avatar: ComponentDocConfig = {
  slug: 'avatar',
  title: 'Avatar',
  description: 'An image that represents a person, with a fallback while it loads or fails.',
  component: Avatar,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the image URL with the image prop and name the avatar with aria-label. Without an image, the text prop is shown.',
      props: () => ({ image: avatarImage, 'aria-label': 'Ada Lovelace', text: 'AL' }),
    },
  ],
  examples: [
    {
      title: 'Fallback',
      description:
        'When there is no image or it fails to load, the avatar shows the text prop, or the icon without it.',
      controls: [
        {
          key: 'source',
          label: 'Image',
          type: 'select',
          options: sources,
          default: 'broken',
        },
        {
          key: 'text',
          label: 'Text',
          type: 'select',
          options: ['AL', 'none'],
          default: 'AL',
        },
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: iconNames,
          default: avatarDefaults.icon,
        },
      ],
      props: (state) => ({
        ...source(state),
        'aria-label': 'Ada Lovelace',
        ...(state.text === 'none' ? {} : { text: state.text! }),
        icon: state.icon!,
      }),
    },
    {
      title: 'Variant',
      description: 'Choose how much visual weight the fallback has.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: avatarVariantNames,
          default: avatarDefaults.variant,
        },
      ],
      props: (state) => ({ 'aria-label': 'Ada Lovelace', text: 'AL', variant: state.variant! }),
    },
    {
      title: 'Color',
      description: 'Choose a palette token or a custom one for the fallback.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: avatarDefaults.color,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: avatarVariantNames,
          default: avatarDefaults.variant,
        },
      ],
      props: (state) => ({
        'aria-label': 'Ada Lovelace',
        text: 'AL',
        color: state.color!,
        variant: state.variant!,
      }),
    },
    {
      title: 'Size',
      description: 'Adjust the box and text size. The icon follows the avatar size.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: avatarSizes,
          default: avatarDefaults.size,
        },
        {
          key: 'source',
          label: 'Image',
          type: 'select',
          options: sources,
          default: 'image',
        },
      ],
      props: (state) => ({
        ...source(state),
        'aria-label': 'Ada Lovelace',
        text: 'AL',
        size: state.size!,
      }),
    },
    {
      title: 'Element',
      description:
        'Render the root as another element with as. A link or a button gets hover, press and focus styles in its color, and looks disabled with disabled or aria-disabled.',
      controls: [
        { key: 'as', label: 'As', type: 'select', options: elements, default: 'button' },
        { key: 'source', label: 'Image', type: 'select', options: sources, default: 'none' },
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: 'primary',
        },
        {
          key: 'disabled',
          label: 'Disabled',
          type: 'select',
          options: disabledStates,
          default: 'none',
        },
      ],
      props: (state) => ({
        ...element(state),
        ...disabled(state),
        ...source(state),
        'aria-label': 'Open the profile of Ada Lovelace',
        text: 'AL',
        color: state.color!,
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Avatar renders a span, or the element given with as, with a native img inside, hidden until it loads. Attributes passed to Avatar reach the root. As a button, a link or a component, the root keeps its own role: Avatar adds no role to it.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          [
            'role="img"',
            'Root',
            'With aria-label or aria-labelledby, the avatar is announced as one image named by it. A role passed to Avatar wins.',
          ],
          ['alt=""', 'Image', 'The name is on the root.'],
          [
            'aria-hidden="true"',
            'Image',
            'Until the image loads, so the hidden img is not announced.',
          ],
          [
            'aria-hidden="true"',
            'Text and icon',
            'The name on the root carries the meaning. Without a name, the avatar is silent.',
          ],
        ],
      },
    },
    {
      title: 'Alternative text',
      description:
        'Pass aria-label with the name of the person. Leave it out only when the name is already next to the avatar, so screen readers skip the avatar instead of hearing the name twice.',
    },
    {
      title: 'Interactive avatars',
      description:
        'With as="button", or as="a" with an href, always pass aria-label with what it does, such as Open the profile of Ada Lovelace. The text and the icon are hidden from screen readers, so without it the control has no name.',
    },
    {
      title: 'Disabled avatars',
      description:
        'disabled only works on a button, which then takes no focus. aria-disabled="true" also works on a link and keeps the focus, so screen readers can find it, but it only changes the look: ignore the press yourself.',
    },
  ],
  api: {
    props: [
      {
        name: 'image',
        type: 'string',
        description: 'URL of the image, rendered as the src of the img.',
      },
      {
        name: 'text',
        type: 'string',
        description: 'Fallback text, such as initials.',
      },
      {
        name: 'icon',
        type: 'IconName',
        default: `'${avatarDefaults.icon}'`,
        description: 'Fallback icon, shown when there is no text.',
      },
      {
        name: 'variant',
        type: 'AvatarVariant',
        typeLink: '#avatar-variant',
        default: `'${avatarDefaults.variant}'`,
        description:
          'Visual weight of the fallback. Inside an AvatarGroup, the group variant is the default.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${avatarDefaults.color}'`,
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom). Inside an AvatarGroup, the group color is the default.',
      },
      {
        name: 'size',
        type: 'AvatarSize',
        typeLink: '#avatar-size',
        default: `'${avatarDefaults.size}'`,
        description: 'Box, text and icon size of the avatar.',
      },
      {
        name: 'delay',
        type: 'number',
        default: String(avatarDefaults.delay),
        description:
          'Milliseconds to wait before showing the fallback, so a fast image does not flash it first.',
      },
      {
        name: 'as',
        type: 'string | Component',
        default: `'${avatarDefaults.as}'`,
        description:
          'Element or component of the root, such as a, button or RouterLink. Links and buttons get hover, press and focus styles.',
      },
      {
        name: 'ui',
        type: 'AvatarUi',
        typeLink: '#avatar-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'loadingStatusChange',
        type: '(status: AvatarLoadingStatus, details: AvatarLoadingStatusChangeDetails) => void',
        description: 'Runs when the image status changes: idle, loading, loaded or error.',
      },
    ],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'Fallback content; replaces the text and the icon.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'AvatarVariant',
        type: avatarVariantNames.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'AvatarSize',
        type: avatarSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'AvatarLoadingStatus',
        type: "'idle' | 'loading' | 'loaded' | 'error'",
      },
      {
        name: 'AvatarLoadingStatusChangeReason',
        type: "'image-load' | 'image-error' | 'src-change'",
      },
      {
        name: 'AvatarLoadingStatusChangeDetails',
        type: 'interface',
        fields: [
          {
            name: 'reason',
            type: 'AvatarLoadingStatusChangeReason',
            typeLink: '#avatar-loading-status-change-reason',
            description: 'Why the status changed: the image loaded, failed, or its source changed.',
          },
          { name: 'event', type: 'Event', description: 'The load or error event behind it.' },
          {
            name: 'source',
            type: 'ChangeSource',
            description: 'How the change was caused, such as programmatic.',
          },
          { name: 'cancel', type: '() => void', description: 'Stops the change.' },
          { name: 'canceled', type: 'boolean', description: 'Whether cancel() was called.' },
        ],
      },
      {
        name: 'AvatarUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'image', type: '() => HTMLAttributes', kept: avatarImageAttrsExclude.join(', ') },
          { name: 'fallback', type: '() => HTMLAttributes', kept: '—' },
          { name: 'text', type: '() => HTMLAttributes', kept: '—' },
          { name: 'icon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
        ],
      },
    ],
  },
}

export default avatar
