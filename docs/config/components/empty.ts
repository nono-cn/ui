import {
  uiInfo,
  type ComponentDocConfig,
  type ExampleSlotContent,
} from '@docs/config/component-docs'
import {
  Avatar,
  Button,
  Empty,
  emptyDefaults,
  emptySizes,
  emptyVariantNames,
  Input,
} from '@nono/ui'

const text = {
  icon: 'folder',
  label: 'No projects yet',
  description: 'Create your first project to start organizing your work.',
} as const

const actions: ExampleSlotContent[] = [
  { name: 'Button', component: Button, props: { label: 'Create project', icon: 'plus' } },
  {
    name: 'Button',
    component: Button,
    props: { label: 'Import', variant: 'outline', color: 'neutral' },
  },
]

const empty: ComponentDocConfig = {
  slug: 'empty',
  title: 'Empty',
  description: 'Fills a view that has no content yet, and tells what to do next.',
  component: Empty,
  slot: actions,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the icon, label and description as props. Put the actions in the default slot.',
      props: () => ({ ...text }),
    },
  ],
  examples: [
    {
      title: 'Variant',
      description:
        'Solid inverts the colors, outline draws a border, soft gives it a muted background and subtle both. Plain has no frame, for views that already have one.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: emptyVariantNames,
          default: emptyDefaults.variant,
        },
      ],
      props: (state) => ({ ...text, variant: state.variant! }),
    },
    {
      title: 'Size',
      description: 'Adjust the icon circle and the text size of the label and the description.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: emptySizes,
          default: emptyDefaults.size,
        },
      ],
      props: (state) => ({ ...text, size: state.size! }),
    },
    {
      title: 'Media',
      description:
        'Replace the icon with the media slot, such as an Avatar for states about a person. The circle keeps its size and its content fills it.',
      controls: [],
      props: () => ({
        label: 'Ada is offline',
        description: 'Leave a message to read when Ada is back.',
      }),
      slot: [
        {
          slot: 'media',
          name: 'Avatar',
          component: Avatar,
          props: { 'aria-label': 'Ada Lovelace', text: 'AL' },
        },
        { name: 'Button', component: Button, props: { label: 'Leave a message' } },
      ],
    },
    {
      title: 'With input',
      description: 'Put an Input in the default slot, such as a search on a not found page.',
      controls: [],
      props: () => ({
        icon: 'search',
        label: 'Page not found',
        description: 'The page you are looking for does not exist. Try searching for it.',
      }),
      slot: [
        {
          name: 'Input',
          component: Input,
          props: { placeholder: 'Search pages...', icon: 'search' },
        },
      ],
    },
    {
      title: 'Without actions',
      description: 'Leave the default slot empty when there is nothing to do yet.',
      controls: [],
      props: () => ({
        icon: 'file',
        label: 'No documents',
        description: 'Documents shared with you will show up here.',
        size: 'sm',
      }),
      slot: [],
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Empty renders native divs with no role. Attributes passed to Empty reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['div', 'Root', 'Block element with no role.'],
          ['aria-hidden="true"', 'Icon', 'The icon is decorative.'],
        ],
      },
    },
    {
      title: 'Heading',
      description:
        'The label is not a heading, since only the page knows the right level. When it should be one, pass role="heading" and aria-level through ui.label.',
    },
    {
      title: 'Live updates',
      description:
        'When the state shows up after an action, such as a search with no results, pass role="status" so screen readers announce it.',
    },
  ],
  api: {
    props: [
      { name: 'icon', type: 'IconName', description: 'Icon shown in a circle above the label.' },
      { name: 'label', type: 'string', description: 'Short line that says what is missing.' },
      { name: 'description', type: 'string', description: 'Text under the label.' },
      {
        name: 'variant',
        type: 'EmptyVariant',
        typeLink: '#empty-variant',
        default: `'${emptyDefaults.variant}'`,
        description: 'Frame around the state.',
      },
      {
        name: 'size',
        type: 'EmptySize',
        typeLink: '#empty-size',
        default: `'${emptyDefaults.size}'`,
        description: 'Icon circle size and text size of the label and the description.',
      },
      {
        name: 'ui',
        type: 'EmptyUi',
        typeLink: '#empty-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      { name: 'default', type: '-', description: 'Actions, such as buttons, links or an input.' },
      {
        name: 'media',
        type: '-',
        description: 'Content of the circle above the label; overrides the icon.',
      },
      { name: 'label', type: '-', description: 'Label content; overrides the label prop.' },
      {
        name: 'description',
        type: '-',
        description: 'Description content; overrides the description prop.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'EmptyVariant',
        type: emptyVariantNames.map((variant) => `'${variant}'`).join(' | '),
        description: 'Frame around the state.',
      },
      {
        name: 'EmptySize',
        type: emptySizes.map((size) => `'${size}'`).join(' | '),
        description: 'Icon circle size and text size of the label and the description.',
      },
      {
        name: 'EmptyUi',
        type: `{
  root?: () => HTMLAttributes
  header?: () => HTMLAttributes
  media?: () => HTMLAttributes
  icon?: () => HTMLAttributes
  label?: () => HTMLAttributes
  description?: () => HTMLAttributes
  content?: () => HTMLAttributes
}`,
        typePre: true,
        description:
          'HTML attributes for each node. root, header, media, label, description and content are div, icon is svg.',
        info: uiInfo,
        kept: [
          { node: 'root', attrs: '—' },
          { node: 'header', attrs: '—' },
          { node: 'media', attrs: '—' },
          { node: 'icon', attrs: '—' },
          { node: 'label', attrs: '—' },
          { node: 'description', attrs: '—' },
          { node: 'content', attrs: '—' },
        ],
      },
    ],
  },
}

export default empty
