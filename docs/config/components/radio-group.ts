import { type ComponentDocConfig, type ExampleValue } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import { withSource } from '@docs/config/component-docs'
import {
  iconAttrsExclude,
  RadioGroup,
  radioGroupDefaults,
  radioGroupIndicators,
  type RadioGroupItemState,
  radioGroupOrientations,
  radioGroupRadioAttrsExclude,
  radioGroupRootAttrsExclude,
  radioGroupSizes,
  radioGroupVariantNames,
} from '@nono/ui'

const booleans = ['false', 'true']

const itemState = `{
  item: RadioGroupItem
  index: number
  checked: boolean
  disabled: boolean
}`

const itemStateSlot = {
  type: 'RadioGroupItemState',
  typeLink: '#radio-group-item-state',
}

const itemStateUi = {
  type: '(state: RadioGroupItemState) => HTMLAttributes',
  typeLink: '#radio-group-item-state',
}

const speeds: ExampleValue = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'overnight', label: 'Overnight' },
]

const plans: ExampleValue = [
  { value: 'hobby', label: 'Hobby', description: 'Free for personal projects.' },
  { value: 'pro', label: 'Pro', description: 'For growing teams.' },
  { value: 'enterprise', label: 'Enterprise', description: 'Custom pricing and support.' },
]

const media: ExampleValue = [
  { value: 'images', label: 'Images', icon: 'image' },
  { value: 'videos', label: 'Videos', icon: 'video' },
  { value: 'audio', label: 'Audio', icon: 'audio' },
]

const backups: ExampleValue = [
  { value: 'hourly', label: 'Hourly', disabled: true },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
]

const strikeDisabled: ExampleValue = {
  label: withSource(
    "({ disabled }) => ({ class: disabled ? 'line-through' : undefined })",
    ({ disabled }: RadioGroupItemState) => ({ class: disabled ? 'line-through' : undefined }),
  ),
}

const radioGroup: ComponentDocConfig = {
  slug: 'radio-group',
  title: 'RadioGroup',
  description: 'Picks one option from a short list, shown as a list, as cards or as a table.',
  component: RadioGroup,
  snapshots: { cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3', preview: 'w-full' },
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the options as items, each with a unique value and a label. Bind the checked value with v-model, or set defaultValue to leave it uncontrolled. Name it with a FormField or an aria-label.',
      props: () => ({
        items: speeds,
        defaultValue: 'standard',
        'aria-label': 'Shipping speed',
      }),
    },
  ],
  examples: [
    {
      title: 'Description',
      description: 'Give items a description when an option needs more explanation.',
      props: () => ({ items: plans, defaultValue: 'hobby', 'aria-label': 'Plan' }),
    },
    {
      title: 'Variant and color',
      description:
        'list leaves the options plain, card gives each one a box and table joins the boxes. The color is a palette token or a custom one for the checked option and the focus ring.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: radioGroupVariantNames,
          default: 'card',
        },
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: radioGroupDefaults.color,
        },
      ],
      props: (state) => ({
        items: plans,
        defaultValue: 'pro',
        variant: state.variant!,
        color: state.color!,
        'aria-label': 'Plan',
      }),
    },
    {
      title: 'Orientation',
      description:
        'Lay the options out in a column or a row. Arrow keys on both axes move between them either way, and they wrap from the last to the first unless loop is false.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: radioGroupOrientations,
          default: 'horizontal',
        },
        {
          key: 'loop',
          label: 'Loop',
          type: 'select',
          options: booleans,
          default: 'true',
        },
      ],
      props: (state) => ({
        items: speeds,
        defaultValue: 'standard',
        orientation: state.orientation!,
        loop: state.loop === 'true',
        'aria-label': 'Shipping speed',
      }),
    },
    {
      title: 'Indicator',
      description:
        'Place the radio at the start or the end of each option, or hide it: the option then shows its icon above the text and marks itself as checked and focused.',
      controls: [
        {
          key: 'indicator',
          label: 'Indicator',
          type: 'select',
          options: radioGroupIndicators,
          default: 'hidden',
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: radioGroupVariantNames,
          default: 'table',
        },
      ],
      props: (state) => ({
        items: media,
        defaultValue: 'images',
        indicator: state.indicator!,
        variant: state.variant!,
        orientation: 'horizontal',
        'aria-label': 'Media',
      }),
    },
    {
      title: 'Size',
      description:
        'size sets the radios, the text and the padding of every option. Inside a FormField, it follows the field.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: radioGroupSizes,
          default: radioGroupDefaults.size,
        },
      ],
      props: (state) => ({
        items: plans,
        defaultValue: 'hobby',
        size: state.size!,
        'aria-label': 'Plan',
      }),
    },
    {
      title: 'Disabled',
      description:
        'A disabled item is skipped by the arrow keys and never checked. disabled on the group stops every item and leaves its value out of its form.',
      controls: [
        {
          key: 'disabled',
          label: 'Disabled',
          type: 'select',
          options: booleans,
          default: 'false',
        },
      ],
      props: (state) => ({
        items: backups,
        defaultValue: 'daily',
        disabled: state.disabled === 'true',
        'aria-label': 'Backups',
      }),
    },
    {
      title: 'Read-only',
      description:
        'Keep the options focusable and the value submitted, but stop changes. Arrow keys move focus without checking anything.',
      props: () => ({
        items: speeds,
        defaultValue: 'express',
        readOnly: true,
        'aria-label': 'Shipping speed',
      }),
    },
    {
      title: 'Styling by state',
      description:
        'Every function of ui but root receives the state of its option, so one function styles them all.',
      props: () => ({
        items: backups,
        defaultValue: 'daily',
        ui: strikeDisabled,
        'aria-label': 'Backups',
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'RadioGroup renders the ui-sdk radio group and follows the WAI-ARIA radio group pattern. Attributes passed to RadioGroup, such as id or aria-label, reach the group.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          [
            'role="radiogroup"',
            'Root',
            'Groups the options, with aria-disabled, aria-readonly and aria-required when they apply.',
          ],
          [
            'aria-invalid="true"',
            'Root',
            'Set by FormField while it shows as invalid. Shows the error color.',
          ],
          ['role="radio"', 'Radio', 'A native button with aria-checked.'],
          ['aria-labelledby', 'Radio', 'Points at the label of its option.'],
          ['aria-describedby', 'Radio', 'Points at the description of its option, if it has one.'],
          [
            'aria-disabled="true"',
            'Radio',
            'Set on disabled options, which are skipped by the arrow keys like disabled native radios.',
          ],
          [
            'type="radio"',
            'Hidden input',
            'One per option, hidden with aria-hidden and out of the tab order, so forms submit, validate and reset the value.',
          ],
        ],
      },
    },
    {
      title: 'Keyboard',
      description:
        'The group is one tab stop: Tab lands on the checked radio, or the first enabled one. Arrow keys on both axes move to the next or previous option and check it, skipping disabled ones and wrapping unless loop is false. Space checks the focused radio and Enter submits its form.',
    },
    {
      title: 'Labelling',
      description:
        'Name the group with a FormField or an aria-label. Each option names its own radio with its label. An option without a label needs an aria-label, set through ui.radio. With the item slot, the text of the slot is the name.',
    },
    {
      title: 'RadioGroup or SegmentedControl',
      description:
        'Both pick one value. Use a SegmentedControl for a few short options on one line, and a RadioGroup when options need a description or there are more of them.',
    },
  ],
  api: {
    props: [
      {
        name: 'items',
        type: 'RadioGroupItem[]',
        typeLink: '#radio-group-item',
        default: '[]',
        description: 'The options. Each needs a unique value.',
      },
      {
        name: 'modelValue',
        type: 'string | null',
        description: 'Value of the checked option, for v-model. null checks nothing.',
      },
      {
        name: 'defaultValue',
        type: 'string | null',
        description:
          'Option checked at first, when uncontrolled. A form reset returns to it. Without it nothing is checked.',
      },
      {
        name: 'orientation',
        type: 'RadioGroupOrientation',
        typeLink: '#radio-group-orientation',
        default: `'${radioGroupDefaults.orientation}'`,
        description:
          'Lays the options out in a row or a column. Arrow keys on both axes work either way.',
      },
      {
        name: 'loop',
        type: 'boolean',
        default: 'true',
        description: 'Whether the arrow keys wrap from the last option to the first.',
      },
      {
        name: 'variant',
        type: 'RadioGroupVariant',
        typeLink: '#radio-group-variant',
        default: `'${radioGroupDefaults.variant}'`,
        description: 'Shows the options as a plain list, as separate cards or as joined boxes.',
      },
      {
        name: 'indicator',
        type: 'RadioGroupIndicator',
        typeLink: '#radio-group-indicator',
        default: `'${radioGroupDefaults.indicator}'`,
        description:
          'Where the radio of each option goes. Hidden, it stays focusable and announced, and the option shows its state.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${radioGroupDefaults.color}'`,
        description:
          'A palette token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom), for the checked option and the focus ring.',
      },
      {
        name: 'size',
        type: 'RadioGroupSize',
        typeLink: '#radio-group-size',
        default: `'${radioGroupDefaults.size}'`,
        description:
          'Radio, text and padding of every option. Inside a FormField, it defaults to the field size.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Stops focus and changes on every option, and leaves it out of its form.',
      },
      {
        name: 'readOnly',
        type: 'boolean',
        default: 'false',
        description: 'Keeps the options focusable and the value submitted, but stops changes.',
      },
      {
        name: 'required',
        type: 'boolean',
        default: 'false',
        description:
          'Blocks form submission until an option is checked, with the browser message. Inside a FormField, it follows the field.',
      },
      {
        name: 'name',
        type: 'string',
        description: 'Name the checked value submits under. Without one, nothing is submitted.',
      },
      {
        name: 'form',
        type: 'string',
        description: 'Id of a form to join, when it is not inside that form.',
      },
      {
        name: 'ui',
        type: 'RadioGroupUi',
        typeLink: '#radio-group-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'update:modelValue',
        type: '(value: string | null) => void',
        description: 'Runs when another option is checked. Not when the change is canceled.',
      },
      {
        name: 'valueChange',
        type: '(value: string | null, details: RadioGroupValueChangeDetails) => void',
        typeLink: '#radio-group-value-change-details',
        description:
          'Runs before a change. details.reason says why (item-press, list-navigation, reset, restore or imperative), and details.cancel() stops it.',
      },
    ],
    slots: [
      {
        name: 'item',
        ...itemStateSlot,
        description:
          'Content of each option after its radio; replaces its icon, label and description.',
      },
      {
        name: 'label',
        ...itemStateSlot,
        description: 'Content of the label of each option; replaces item.label.',
      },
      {
        name: 'description',
        ...itemStateSlot,
        description: 'Content of the description of each option; replaces item.description.',
      },
    ],
    expose: [
      {
        name: 'getValue',
        type: '() => string | null',
        description: 'Value of the checked option.',
      },
      {
        name: 'setValue',
        type: '(value: string | null, details?: { reason?, event? }) => boolean',
        description:
          'Checks an option, or nothing with null, as a user would. Disabled items and a read-only group ignore it. Returns false when canceled.',
      },
      {
        name: 'focus',
        type: '() => void',
        description: 'Moves focus to the checked radio, or the first one.',
      },
    ],
    types: [
      {
        name: 'RadioGroupItem',
        type: 'interface',
        fields: [
          {
            name: 'value',
            type: 'string',
            required: true,
            description: 'What the value becomes when this option is checked.',
          },
          { name: 'label', type: 'string', description: 'Text of the option. Names its radio.' },
          {
            name: 'description',
            type: 'string',
            description: 'Text below the label. Describes its radio.',
          },
          {
            name: 'icon',
            type: 'IconName',
            description: 'Icon before the text, or above it with the indicator hidden.',
          },
          {
            name: 'disabled',
            type: 'boolean',
            description: 'Skips the option: arrow keys pass it and it is never checked.',
          },
        ],
      },
      { name: 'RadioGroupItemState', type: itemState, typePre: true },
      {
        name: 'RadioGroupOrientation',
        type: radioGroupOrientations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'RadioGroupVariant',
        type: radioGroupVariantNames.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'RadioGroupIndicator',
        type: radioGroupIndicators.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'RadioGroupSize',
        type: radioGroupSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'RadioGroupUi',
        type: 'interface',
        ui: [
          {
            name: 'root',
            type: '() => HTMLAttributes',
            kept: radioGroupRootAttrsExclude.join(', '),
          },
          { name: 'item', ...itemStateUi, kept: '—' },
          { name: 'container', ...itemStateUi, kept: '—' },
          { name: 'radio', ...itemStateUi, kept: radioGroupRadioAttrsExclude.join(', ') },
          { name: 'indicator', ...itemStateUi, kept: '—' },
          { name: 'icon', ...itemStateUi, kept: iconAttrsExclude.join(', ') },
          { name: 'content', ...itemStateUi, kept: '—' },
          { name: 'label', ...itemStateUi, kept: '—' },
          { name: 'description', ...itemStateUi, kept: '—' },
        ],
      },
      {
        name: 'RadioGroupValueChangeDetails',
        type: 'ChangeDetails<RadioGroupValueChangeReason>',
        typeLink: '#radio-group-value-change-reason',
      },
      {
        name: 'RadioGroupValueChangeReason',
        type: "'item-press' | 'list-navigation' | 'reset' | 'restore' | 'imperative'",
      },
    ],
  },
}

export default radioGroup
