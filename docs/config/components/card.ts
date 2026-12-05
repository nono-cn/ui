import {
  uiInfo,
  type ComponentDocConfig,
  type ExampleSlotContent,
} from '@docs/config/component-docs'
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
  description: 'Groups related content and actions in a frame with a header, body and footer.',
  component: Card,
  slot: content,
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
        'Card renders native divs with no role, and the root as the element given with as. Attributes passed to Card reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [['div', 'Root', 'Block element with no role, or the element given with as.']],
      },
    },
    {
      title: 'Heading',
      description:
        'The label is not a heading, since only the page knows the right level. When it should be one, pass role="heading" and aria-level through ui.label, or put a heading in the label slot.',
    },
    {
      title: 'Landmarks',
      description:
        'Render the root as section or article when the card stands on its own, and name it with aria-labelledby pointing to the label id set through ui.label.',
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
      { name: 'default', type: '-', description: 'Body of the card.' },
      {
        name: 'header',
        type: '-',
        description: 'Header content; replaces the label, the description and the actions.',
      },
      { name: 'label', type: '-', description: 'Label content; replaces the label text.' },
      {
        name: 'description',
        type: '-',
        description: 'Description content; replaces the description text.',
      },
      {
        name: 'actions',
        type: '-',
        description: 'Controls at the end of the header, such as a button or a menu.',
      },
      { name: 'footer', type: '-', description: 'Content under the body, such as actions.' },
    ],
    expose: [],
    types: [
      {
        name: 'CardUi',
        type: `{
  root?: () => HTMLAttributes
  header?: () => HTMLAttributes
  label?: () => HTMLAttributes
  description?: () => HTMLAttributes
  actions?: () => HTMLAttributes
  body?: () => HTMLAttributes
  footer?: () => HTMLAttributes
}`,
        typePre: true,
        description:
          'HTML attributes for each node. root is the element given with as, div by default; the other nodes are div.',
        info: uiInfo,
        kept: [
          { node: 'root', attrs: '—' },
          { node: 'header', attrs: '—' },
          { node: 'label', attrs: '—' },
          { node: 'description', attrs: '—' },
          { node: 'actions', attrs: '—' },
          { node: 'body', attrs: '—' },
          { node: 'footer', attrs: '—' },
        ],
      },
    ],
  },
}

export default card
