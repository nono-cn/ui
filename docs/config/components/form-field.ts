import { type ComponentDocConfig } from '@docs/config/component-docs'
import { FormField, formFieldDefaults, formFieldSizes, Input } from '@nono/ui'

const booleans = ['false', 'true']
const label = 'Email'

const formField: ComponentDocConfig = {
  slug: 'form-field',
  title: 'FormField',
  description: 'Wraps a form control with its label, description and error message.',
  component: FormField,
  slot: { name: 'Input', component: Input, props: { placeholder: 'you@example.com' } },
  snapshots: {
    cases:
      'grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] items-start gap-x-8 gap-y-6 [&_figcaption]:w-full [&_figcaption]:truncate',
    preview: 'w-full',
  },
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put a control such as Input or Textarea in the default slot. The label points at it without an id.',
      props: () => ({ label }),
    },
  ],
  examples: [
    {
      title: 'Description',
      description:
        'Add a note under the control. Screen readers read it with the control, and the error message takes its place.',
      controls: [],
      props: () => ({ label, description: 'We never share your email.' }),
    },
    {
      title: 'Hint',
      description: 'Show a short note beside the label, such as Optional.',
      controls: [],
      props: () => ({ label, hint: 'Optional' }),
    },
    {
      title: 'Error',
      description:
        'Pass a message to show it and mark the control invalid, or true to mark it without a message.',
      controls: [
        {
          key: 'message',
          label: 'Message',
          type: 'select',
          options: booleans,
          default: 'true',
        },
      ],
      props: (state) => ({
        label,
        description: 'We never share your email.',
        error: state.message === 'true' ? 'Enter a valid email.' : true,
      }),
    },
    {
      title: 'Size',
      description: 'Size the texts, and the control unless it sets its own size.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: formFieldSizes,
          default: formFieldDefaults.size,
        },
      ],
      props: (state) => ({
        label,
        description: 'We never share your email.',
        size: state.size!,
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'FormField renders the ui-sdk field, which wires the label, description and error to the control. Attributes passed to FormField reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['for', 'Label', 'Id of the control, made for it when it has none.'],
          ['aria-describedby', 'Control', 'Ids of the description and the error.'],
          ['aria-invalid="true"', 'Control', 'Set while the field shows as invalid.'],
        ],
      },
    },
    {
      title: 'Validation',
      description:
        'Without error, the field follows the browser: once a submit finds the control invalid, the error shows its message, such as for a required control left empty. Pass error to decide yourself, for example from a form library or the server.',
    },
    {
      title: 'Hint',
      description:
        'The hint is not read with the control. Put what a screen reader needs in the label or the description.',
    },
    {
      title: 'Custom controls',
      description:
        'A native input, select, textarea or button placed right in the default slot is wired as it renders, server included, and takes the name of the field. Deeper inside another element or component, the field still finds it, but only once mounted. A control without one, such as a div with role combobox, calls useFormFieldControl and binds attrs() on the element that takes focus: it gets the ids and aria-* of the field from the server render on. It also returns size, its own winning over the field, and name, the one of the field winning over its own, for the control to apply.',
    },
  ],
  api: {
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Name of the control. The label slot replaces it.',
      },
      {
        name: 'description',
        type: 'string',
        description: 'Note under the control, hidden while the field shows as invalid.',
      },
      { name: 'hint', type: 'string', description: 'Short note beside the label.' },
      {
        name: 'error',
        type: 'string | boolean',
        description:
          'A message shows it and marks the field invalid; true marks it with the browser message; false hides every error. Leave it out to follow the browser validation.',
      },
      {
        name: 'name',
        type: 'string',
        description: 'Name the control submits under, over its own name.',
      },
      {
        name: 'size',
        type: 'FormFieldSize',
        typeLink: '#form-field-size',
        default: `'${formFieldDefaults.size}'`,
        description: 'Text size of the parts, and size of a control that sets none.',
      },
      {
        name: 'ui',
        type: 'FormFieldUi',
        typeLink: '#form-field-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      { name: 'default', type: '-', description: 'The control, such as Input or Textarea.' },
      { name: 'label', type: '-', description: 'Label content; overrides the label fallback.' },
      { name: 'hint', type: '-', description: 'Hint content; overrides the hint fallback.' },
      {
        name: 'description',
        type: '-',
        description: 'Description content; overrides the description fallback.',
      },
      {
        name: 'error',
        type: `{
  message: string
}`,
        typePre: true,
        description:
          'Error content. Receives message: the error prop when it is a string, or the browser message.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'FormFieldSize',
        type: formFieldSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'FormFieldUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'header', type: '() => HTMLAttributes', kept: '—' },
          { name: 'label', type: '() => HTMLAttributes', kept: '—' },
          { name: 'hint', type: '() => HTMLAttributes', kept: '—' },
          { name: 'container', type: '() => HTMLAttributes', kept: '—' },
          { name: 'error', type: '() => HTMLAttributes', kept: '—' },
          { name: 'description', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default formField
