import { type ComponentDocConfig, type ExampleSlotContent } from '@docs/config/component-docs'
import { FieldSet, FormField, Input, Switch, Textarea } from '@nono/ui'

const legend = 'Shipping address'
const description = 'Where we send your order.'

function field(label: string, control: ExampleSlotContent): ExampleSlotContent {
  return { name: 'FormField', component: FormField, props: { label }, children: [control] }
}

function input(placeholder: string): ExampleSlotContent {
  return { name: 'Input', component: Input, props: { placeholder } }
}

const address: ExampleSlotContent[] = [
  field('Street', input('123 Main St')),
  field('City', input('Madrid')),
]

const toggles: ExampleSlotContent[] = [
  ['Weekly digest', 'A summary of your week, every Monday.'],
  ['Product news', 'New features and improvements.'],
].map(([label, note]) => ({
  name: 'FormField',
  component: FormField,
  props: { label: label!, description: note!, orientation: 'horizontal' },
  children: [{ name: 'Switch', component: Switch, props: {} }],
}))

const fieldSet: ComponentDocConfig = {
  slug: 'field-set',
  title: 'FieldSet',
  description: 'Groups related form fields under a legend and a description.',
  component: FieldSet,
  slot: address,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put FormField components in the default slot and name the group with legend. Screen readers say the legend as focus enters the group.',
      props: () => ({ legend, class: 'max-w-sm' }),
    },
  ],
  examples: [
    {
      title: 'Description',
      description:
        'Add a note under the legend. Screen readers read it with the legend as focus enters the group.',
      controls: [],
      props: () => ({ legend, description, class: 'max-w-sm' }),
    },
    {
      title: 'Choice controls',
      description: 'Group related switches or checkboxes, each in its own horizontal FormField.',
      controls: [],
      slot: toggles,
      props: () => ({
        legend: 'Email notifications',
        description: 'Choose what we send to your inbox.',
        class: 'max-w-sm',
      }),
    },
    {
      title: 'Layout',
      description:
        'The fields sit in a column. Pass classes to the group through ui to lay them out another way, such as a grid.',
      controls: [],
      slot: [...address, field('Postal code', input('28001')), field('Country', input('Spain'))],
      props: () => ({
        legend,
        description,
        ui: { group: () => ({ class: 'grid grid-cols-2 gap-x-4 gap-y-6' }) },
        class: 'max-w-md',
      }),
    },
    {
      title: 'Nested',
      description:
        'Put a FieldSet inside another one to split a long form into sections. Each one names its own group.',
      controls: [],
      slot: [
        {
          name: 'FieldSet',
          component: FieldSet,
          props: { legend },
          children: address,
        },
        {
          name: 'FieldSet',
          component: FieldSet,
          props: { legend: 'Delivery notes' },
          children: [
            field('Instructions', {
              name: 'Textarea',
              component: Textarea,
              props: { placeholder: 'Leave it at the door' },
            }),
          ],
        },
      ],
      props: () => ({
        legend: 'Checkout',
        description: 'Tell us where and how to deliver.',
        class: 'max-w-sm',
      }),
    },
    {
      title: 'Disabled',
      description:
        'Disable every control inside the group at once. The controls leave the form, so they do not submit.',
      controls: [],
      props: () => ({ legend, description, disabled: true, class: 'max-w-sm' }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'FieldSet renders the ui-sdk field set: a native fieldset whose first child is its legend. Attributes passed to FieldSet reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['aria-labelledby', 'Root', 'Id of the legend.'],
          ['aria-describedby', 'Root', 'Id of the description.'],
          ['disabled', 'Root', 'Set while disabled, so the browser disables every control inside.'],
          [
            'data-disabled',
            'Root, legend, description',
            'Set while disabled, by itself or by a FieldSet around it.',
          ],
        ],
      },
    },
    {
      title: 'Legend',
      description:
        'Without a legend, the group has no name. When the page already names it, pass aria-label or aria-labelledby instead.',
    },
  ],
  api: {
    props: [
      {
        name: 'legend',
        type: 'string',
        description: 'Name of the group. The legend slot replaces it.',
      },
      {
        name: 'description',
        type: 'string',
        description: 'Note under the legend that describes the group.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disables every control inside and leaves them out of the form.',
      },
      {
        name: 'ui',
        type: 'FieldSetUi',
        typeLink: '#field-set-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      { name: 'default', type: '-', description: 'The grouped FormField components.' },
      { name: 'legend', type: '-', description: 'Legend content; overrides the legend fallback.' },
      {
        name: 'description',
        type: '-',
        description: 'Description content; overrides the description fallback.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'FieldSetUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'legend', type: '() => HTMLAttributes', kept: '—' },
          { name: 'description', type: '() => HTMLAttributes', kept: '—' },
          { name: 'group', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default fieldSet
