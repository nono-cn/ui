import { type ComponentDocConfig, type ExampleSlotContent } from '@docs/config/component-docs'
import landscapeImage from '@docs/assets/landscape.svg'
import { Button, Card, cardDefaults } from '@nono/ui'

const text = {
  label: 'Team plan',
  description: 'Billed monthly, cancel at any time.',
} as const

const body: ExampleSlotContent = {
  text: 'Up to 10 members, shared projects and priority support.',
}

const footer: ExampleSlotContent[] = [
  { slot: 'footer', name: 'Button', component: Button, props: { label: 'Upgrade' } },
  {
    slot: 'footer',
    name: 'Button',
    component: Button,
    props: { label: 'Compare plans', variant: 'outline', color: 'neutral' },
  },
]

const content: ExampleSlotContent[] = [body, ...footer]

const elements = ['div', 'article', 'section', 'li']

const card: ComponentDocConfig = {
  slug: 'card',
  title: 'Card',
  description: 'Groups related content and actions in a frame with a header, content and footer.',
  component: Card,
  slot: content,
  snapshots: { cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3', preview: 'w-full' },
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the label and description as props, put the content in the default slot and the actions in the footer slot.',
      props: () => ({ ...text, class: 'max-w-sm' }),
    },
  ],
  examples: [
    {
      title: 'Media',
      description:
        'The media slot goes first, edge to edge and without top padding, for a cover image. An img inside it fills the width.',
      props: () => ({
        label: 'Design systems meetup',
        description: 'Thursday, 6 pm, at the studio.',
        class: 'max-w-sm',
      }),
      slot: [
        {
          slot: 'media',
          name: 'img',
          component: 'img',
          props: { src: landscapeImage, alt: '', class: 'aspect-video' },
        },
        { slot: 'footer', name: 'Button', component: Button, props: { label: 'View event' } },
      ],
    },
    {
      title: 'Element',
      description:
        'Render the root as another element with as, such as article for a standalone piece of content or li inside a list.',
      controls: [{ key: 'as', label: 'As', type: 'select', options: elements, default: 'article' }],
      props: (state) => ({ ...text, as: state.as!, class: 'max-w-sm' }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Card renders native divs with no role, the label as an h3, and the root as the element given with as. Attributes passed to Card reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['div', 'Root', 'Block element with no role, or the element given with as.'],
          ['h3', 'Label', 'Heading of the card, so screen readers can jump between cards.'],
        ],
      },
    },
    {
      title: 'Heading',
      description:
        'The label is an h3. When the page needs another level, pass aria-level through ui.label; when it should not be a heading, pass role="none". Keep the label slot to inline content, since a heading cannot hold another one; for other markup, use the header slot.',
    },
    {
      title: 'Clickable cards',
      description:
        'With as="a" and an href, or as="button", the whole card is one control, named by all its text, with a pointer cursor and a hover background. A link or a button cannot contain other controls, so leave the content and footer slots without buttons or links.',
    },
    {
      title: 'Landmarks',
      description:
        'Render the root as section or article when the card stands on its own, and name it with aria-labelledby pointing to the label id set through ui.label.',
    },
    {
      title: 'Images',
      description:
        'Give a cover image in the media slot an empty alt when it is decorative, and a text alternative when it carries meaning.',
    },
  ],
  api: {
    props: [
      { name: 'label', type: 'string', description: 'Title of the card, in the header.' },
      { name: 'description', type: 'string', description: 'Text under the label.' },
      {
        name: 'as',
        type: 'string | Component',
        default: `'${cardDefaults.as}'`,
        description: 'Element or component of the root, such as article, section or li.',
      },
      {
        name: 'ui',
        type: 'CardUi',
        typeLink: '#card-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      { name: 'default', type: '-', description: 'Content of the card.' },
      {
        name: 'media',
        type: '-',
        description: 'Content above the header, edge to edge, such as a cover image.',
      },
      {
        name: 'header',
        type: '-',
        description: 'Header content; replaces the label and the description.',
      },
      { name: 'label', type: '-', description: 'Label content; replaces the label text.' },
      {
        name: 'description',
        type: '-',
        description: 'Description content; replaces the description text.',
      },
      {
        name: 'footer',
        type: '-',
        description:
          'Content at the bottom, on a muted band with a top border, such as the main actions.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'CardUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'media', type: '() => HTMLAttributes', kept: '—' },
          { name: 'header', type: '() => HTMLAttributes', kept: '—' },
          { name: 'label', type: '() => HTMLAttributes', kept: '—' },
          { name: 'description', type: '() => HTMLAttributes', kept: '—' },
          { name: 'content', type: '() => HTMLAttributes', kept: '—' },
          { name: 'footer', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default card
