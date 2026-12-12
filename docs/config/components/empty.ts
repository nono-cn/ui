import { type ComponentDocConfig, type ExampleSlotContent } from '@docs/config/component-docs'
import {
  Avatar,
  Button,
  Empty,
  emptyDefaults,
  emptySizes,
  emptyVariantNames,
  iconAttrsExclude,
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
  snapshots: { cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3', preview: 'w-full' },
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
        'Outline draws a dashed border, soft gives it a muted background and subtle a solid border and the background. Plain has no frame, for views that already have one.',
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
      description:
        'Adjust the padding, the gaps, the icon tile and the text of the label and the description.',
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
        'Replace the icon with the media slot, such as an Avatar for states about a person. The slot has no tile: its content keeps its own shape and size.',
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
      {
        name: 'icon',
        type: 'IconName',
        description: 'Icon in a tile above the label; the media slot replaces it.',
      },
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
        description: 'Padding, gaps, icon tile and text size of the label and the description.',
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
        description:
          'Content above the label, without the tile, such as an Avatar or an image; replaces the icon.',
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
      },
      {
        name: 'EmptySize',
        type: emptySizes.map((size) => `'${size}'`).join(' | '),
      },
      {
        name: 'EmptyUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'header', type: '() => HTMLAttributes', kept: '—' },
          { name: 'media', type: '() => HTMLAttributes', kept: '—' },
          { name: 'icon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
          { name: 'label', type: '() => HTMLAttributes', kept: '—' },
          { name: 'description', type: '() => HTMLAttributes', kept: '—' },
          { name: 'content', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default empty
