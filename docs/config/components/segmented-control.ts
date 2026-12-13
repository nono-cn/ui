import { type ComponentDocConfig, type ExampleValue } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import { withSource } from '@docs/config/component-docs'
import {
  iconAttrsExclude,
  SegmentedControl,
  type SegmentedControlItemState,
  segmentedControlDefaults,
  segmentedControlOrientations,
  segmentedControlSizes,
  segmentedControlVariantNames,
} from '@nono/ui'

const booleans = ['false', 'true']

const itemState = `{
  item: SegmentedControlItem
  index: number
  checked: boolean
  disabled: boolean
}`

const itemStateSlot = {
  type: 'SegmentedControlItemState',
  typeLink: '#segmented-control-item-state',
}

const itemStateUi = {
  type: '(state: SegmentedControlItemState) => HTMLAttributes',
  typeLink: '#segmented-control-item-state',
}

const periods: ExampleValue = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

const media: ExampleValue = [
  { value: 'images', label: 'Images', icon: 'image' },
  { value: 'videos', label: 'Videos', icon: 'video' },
  { value: 'audio', label: 'Audio', icon: 'audio' },
]

const mediaIcons: ExampleValue = [
  { value: 'Images', icon: 'image' },
  { value: 'Videos', icon: 'video' },
  { value: 'Audio', icon: 'audio' },
  { value: 'Documents', icon: 'fileText' },
]

const billing: ExampleValue = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'lifetime', label: 'Lifetime', disabled: true },
]

const alignment: ExampleValue = [
  { value: 'top', label: 'Top' },
  { value: 'middle', label: 'Middle' },
  { value: 'bottom', label: 'Bottom' },
]

const labelFromValue: ExampleValue = {
  item: withSource(
    "({ item }) => ({ 'aria-label': item.value })",
    ({ item }: SegmentedControlItemState) => ({ 'aria-label': item.value }),
  ),
}

const segmentedControl: ComponentDocConfig = {
  slug: 'segmented-control',
  title: 'SegmentedControl',
  description:
    'Picks one of a few options from a row of segments, with an indicator that slides to the choice.',
  component: SegmentedControl,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the options as items, each with a unique value and a label. Bind the checked value with v-model, or set defaultValue to leave it uncontrolled. Name it with a FormField or an aria-label.',
      props: () => ({ items: periods, defaultValue: 'week', 'aria-label': 'Range' }),
    },
  ],
  examples: [
    {
      title: 'Variant and color',
      description:
        'The variant draws the indicator: solid fills it with the color, outline raises a surface with a thin border, soft tints it and subtle tints it with a border. The color is a palette token or a custom one for the indicator, the checked text and the focus ring.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: segmentedControlVariantNames,
          default: segmentedControlDefaults.variant,
        },
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: segmentedControlDefaults.color,
        },
      ],
      props: (state) => ({
        items: periods,
        defaultValue: 'week',
        variant: state.variant!,
        color: state.color!,
        'aria-label': 'Range',
      }),
    },
    {
      title: 'Size',
      description:
        'size sets the height, text and icons of every segment. Inside a FormField, it follows the field.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: segmentedControlSizes,
          default: segmentedControlDefaults.size,
        },
      ],
      props: (state) => ({
        items: media,
        defaultValue: 'images',
        size: state.size!,
        'aria-label': 'Media',
      }),
    },
    {
      title: 'Icons',
      description:
        'Give items an icon before the label. Icons are decorative: the label names the segment.',
      props: () => ({ items: media, defaultValue: 'images', 'aria-label': 'Media' }),
    },
    {
      title: 'Icon only',
      description:
        'Without a label a segment is square, and it needs an aria-label: ui.item receives each item, so one function names them all.',
      props: () => ({
        items: mediaIcons,
        defaultValue: 'Images',
        'aria-label': 'Media',
        ui: labelFromValue,
      }),
    },
    {
      title: 'Orientation',
      description:
        'Stack the segments in a column. Arrow keys on both axes move between them either way, as in any radio group, and they wrap from the last to the first unless loop is false.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: segmentedControlOrientations,
          default: 'vertical',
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
        items: alignment,
        defaultValue: 'middle',
        orientation: state.orientation!,
        loop: state.loop === 'true',
        'aria-label': 'Vertical alignment',
      }),
    },
    {
      title: 'Disabled',
      description:
        'A disabled item is skipped by the arrow keys and never checked. disabled on the control stops every item and leaves its value out of its form.',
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
        items: billing,
        defaultValue: 'monthly',
        disabled: state.disabled === 'true',
        'aria-label': 'Billing period',
      }),
    },
    {
      title: 'Read-only',
      description:
        'Keep the segments focusable and the value submitted, but stop changes. Arrow keys move focus without checking anything.',
      props: () => ({
        items: periods,
        defaultValue: 'week',
        readOnly: true,
        'aria-label': 'Range',
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'SegmentedControl renders the ui-sdk segmented control and follows the WAI-ARIA radio group pattern. Attributes passed to SegmentedControl, such as id or aria-label, reach the group.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          [
            'role="radiogroup"',
            'Root',
            'Groups the segments, with aria-orientation, and aria-disabled, aria-readonly and aria-required when they apply.',
          ],
          ['role="radio"', 'Item', 'A native button with aria-checked.'],
          [
            'aria-disabled="true"',
            'Item',
            'Set on disabled items, which are skipped by the arrow keys like disabled native radios.',
          ],
          ['role="presentation"', 'Indicator', 'Decorative, so screen readers skip it.'],
          [
            'type="radio"',
            'Hidden input',
            'One per item, hidden with aria-hidden and out of the tab order, so forms submit, validate and reset the value.',
          ],
        ],
      },
    },
    {
      title: 'Keyboard',
      description:
        'The control is one tab stop: Tab lands on the checked segment, or the first enabled one. Arrow keys on both axes move to the next or previous segment and check it, skipping disabled ones and wrapping unless loop is false. Space checks the focused segment and Enter submits its form.',
    },
    {
      title: 'Labelling',
      description:
        'Name the control with a FormField or an aria-label. Icon-only segments need an aria-label, set through ui.item. Icons are hidden from screen readers.',
    },
    {
      title: 'Motion',
      description:
        'The indicator slides to the checked segment in 200ms. With prefers-reduced-motion it moves without a transition.',
    },
    {
      title: 'SegmentedControl or Tabs',
      description:
        'A segmented control picks a value, like a radio group, and has no panels. To switch between panels of content, use Tabs, which links each tab to its panel.',
    },
  ],
  api: {
    props: [
      {
        name: 'items',
        type: 'SegmentedControlItem[]',
        typeLink: '#segmented-control-item',
        default: '[]',
        description: 'The segments. Each needs a unique value.',
      },
      {
        name: 'modelValue',
        type: 'string | null',
        description: 'Value of the checked segment, for v-model. null checks nothing.',
      },
      {
        name: 'defaultValue',
        type: 'string | null',
        description:
          'Segment checked at first, when uncontrolled. A form reset returns to it. Without it nothing is checked.',
      },
      {
        name: 'orientation',
        type: 'SegmentedControlOrientation',
        typeLink: '#segmented-control-orientation',
        default: `'${segmentedControlDefaults.orientation}'`,
        description:
          'Lays the segments out in a row or a column. Arrow keys on both axes work either way.',
      },
      {
        name: 'loop',
        type: 'boolean',
        default: 'true',
        description: 'Whether the arrow keys wrap from the last segment to the first.',
      },
      {
        name: 'variant',
        type: 'SegmentedControlVariant',
        typeLink: '#segmented-control-variant',
        default: `'${segmentedControlDefaults.variant}'`,
        description: 'How the indicator behind the checked segment is drawn.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${segmentedControlDefaults.color}'`,
        description:
          'A palette token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom), for the indicator, the checked text and the focus ring.',
      },
      {
        name: 'size',
        type: 'SegmentedControlSize',
        typeLink: '#segmented-control-size',
        default: `'${segmentedControlDefaults.size}'`,
        description:
          'Height, text and icon size of every segment. Inside a FormField, it defaults to the field size.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Stops focus and changes on every segment, and leaves it out of its form.',
      },
      {
        name: 'readOnly',
        type: 'boolean',
        default: 'false',
        description: 'Keeps the segments focusable and the value submitted, but stops changes.',
      },
      {
        name: 'required',
        type: 'boolean',
        default: 'false',
        description:
          'Blocks form submission until a segment is checked, with the browser message. Inside a FormField, it follows the field.',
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
        type: 'SegmentedControlUi',
        typeLink: '#segmented-control-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'update:modelValue',
        type: '(value: string | null) => void',
        description: 'Runs when another segment is checked. Not when the change is canceled.',
      },
      {
        name: 'valueChange',
        type: '(value: string | null, details: SegmentedControlValueChangeDetails) => void',
        description:
          'Runs before a change. details.reason says why (item-press, list-navigation, reset, restore or imperative), and details.cancel() stops it.',
      },
    ],
    slots: [
      {
        name: 'item',
        ...itemStateSlot,
        description: 'Content of each segment; replaces its leading, label and trailing nodes.',
      },
      {
        name: 'item-leading',
        ...itemStateSlot,
        description: 'Content before the label of each segment; replaces the item icon.',
      },
      {
        name: 'item-label',
        ...itemStateSlot,
        description: 'Content of the label node of each segment; replaces item.label.',
      },
      {
        name: 'item-trailing',
        ...itemStateSlot,
        description: 'Content after the label of each segment, such as a count.',
      },
    ],
    expose: [
      {
        name: 'getValue',
        type: '() => string | null',
        description: 'Value of the checked segment.',
      },
      {
        name: 'setValue',
        type: '(value: string | null, options?: { reason?, event? }) => boolean',
        description:
          'Checks a segment, or nothing with null, as a user would. Disabled items and a read-only control ignore it. Returns false when canceled.',
      },
      {
        name: 'focus',
        type: '() => void',
        description: 'Moves focus to the checked segment, or the first one.',
      },
    ],
    types: [
      {
        name: 'SegmentedControlItem',
        type: 'interface',
        fields: [
          {
            name: 'value',
            type: 'string',
            required: true,
            description: 'What the value becomes when this segment is checked.',
          },
          { name: 'label', type: 'string', description: 'Text of the segment.' },
          { name: 'icon', type: 'IconName', description: 'Icon before the label.' },
          {
            name: 'disabled',
            type: 'boolean',
            description: 'Skips the segment: arrow keys pass it and it is never checked.',
          },
        ],
      },
      { name: 'SegmentedControlItemState', type: itemState, typePre: true },
      {
        name: 'SegmentedControlOrientation',
        type: segmentedControlOrientations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SegmentedControlVariant',
        type: segmentedControlVariantNames.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SegmentedControlSize',
        type: segmentedControlSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SegmentedControlUi',
        type: 'interface',
        ui: [
          {
            name: 'root',
            type: '() => HTMLAttributes',
            kept: 'role, aria-orientation, data-orientation',
          },
          { name: 'indicator', type: '() => HTMLAttributes', kept: 'role, data-orientation' },
          { name: 'item', ...itemStateUi, kept: 'type, role, tabindex, aria-checked' },
          { name: 'itemLeading', ...itemStateUi, kept: '—' },
          { name: 'itemLeadingIcon', ...itemStateUi, kept: iconAttrsExclude.join(', ') },
          { name: 'itemLabel', ...itemStateUi, kept: '—' },
          { name: 'itemTrailing', ...itemStateUi, kept: '—' },
        ],
      },
      {
        name: 'SegmentedControlValueChangeDetails',
        type: 'ChangeDetails<SegmentedControlValueChangeReason>',
      },
      {
        name: 'SegmentedControlValueChangeReason',
        type: "'item-press' | 'list-navigation' | 'reset' | 'restore' | 'imperative'",
      },
      {
        name: 'SegmentedControlExpose',
        type: "Pick<SegmentedControlController, 'getValue' | 'setValue' | 'focus'>",
      },
    ],
  },
}

export default segmentedControl
