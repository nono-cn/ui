import { type ComponentDocConfig } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import { Slider, sliderDefaults, sliderOrientations, sliderSizes } from '@nono/ui'

const name = { 'aria-label': 'Volume' }

const state = `{
  value: number | number[]
  disabled: boolean
  readOnly: boolean
  required: boolean
  dragging: boolean
  orientation: SliderOrientation
}`

const thumbState = `{
  disabled: boolean
  readOnly: boolean
  required: boolean
  dragging: boolean
  orientation: SliderOrientation
  index: number
  thumbValue: number
  percent: number
}`

const sliderDocs: ComponentDocConfig = {
  slug: 'slider',
  title: 'Slider',
  description:
    'Picks a number or a range along a scale by dragging a thumb or with the arrow keys.',
  component: Slider,
  snapshots: { cases: 'grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3', preview: 'w-full' },
  usage: [
    {
      title: 'Basic usage',
      description:
        'Bind the value with v-model, or set defaultValue to leave it uncontrolled. Name it with a FormField, a Label or an aria-label.',
      props: () => ({ ...name, defaultValue: 50 }),
    },
  ],
  examples: [
    {
      title: 'Range',
      description:
        'Pass an array for a range: one thumb per number. The thumbs never pass each other. Name each one with thumbLabels.',
      props: () => ({
        'aria-label': 'Price',
        defaultValue: [20, 70],
        thumbLabels: ['Minimum price', 'Maximum price'],
      }),
    },
    {
      title: 'Format',
      description:
        'format sets how screen readers hear each value: Intl.NumberFormat options, like a currency, or a function of the value. locale sets the language it is formatted in.',
      props: () => ({
        'aria-label': 'Price',
        defaultValue: [200, 800],
        max: 1000,
        step: 10,
        format: { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 },
        thumbLabels: ['Minimum price', 'Maximum price'],
      }),
    },
    {
      title: 'Step and bounds',
      description:
        'min and max set the bounds and step how far one step moves, counted from min. Page Up, Page Down and Shift with an arrow move by largeStep.',
      props: () => ({
        'aria-label': 'Opacity',
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.05,
        format: { style: 'percent' },
      }),
    },
    {
      title: 'Distance between thumbs',
      description: 'Keep neighbouring thumbs a number of steps apart with minStepsBetweenThumbs.',
      props: () => ({
        'aria-label': 'Hours',
        defaultValue: [9, 17],
        max: 24,
        minStepsBetweenThumbs: 2,
        thumbLabels: ['Start', 'End'],
      }),
    },
    {
      title: 'Color',
      description: 'Color of the filled part, the thumb border and the focus ring.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: sliderDefaults.color,
        },
      ],
      props: (state) => ({
        ...name,
        defaultValue: 60,
        color: state.color!,
      }),
    },
    {
      title: 'Size',
      description: 'Adjust the track and thumb size. Inside a FormField, it follows the field.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: sliderSizes,
          default: sliderDefaults.size,
        },
      ],
      props: (state) => ({ ...name, defaultValue: 60, size: state.size! }),
    },
    {
      title: 'Orientation',
      description:
        'A vertical slider grows upward and takes the height of its container, so give it one. ArrowUp increases it.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: sliderOrientations,
          default: 'vertical',
        },
      ],
      props: (state) => ({
        ...name,
        defaultValue: 60,
        orientation: state.orientation!,
        class: state.orientation === 'vertical' ? 'h-48' : '',
      }),
    },
    {
      title: 'Inverted',
      description:
        'Grow from the right, or from the left in right-to-left text. Pointer and arrow keys follow: ArrowRight moves toward the minimum. It applies to horizontal sliders only.',
      props: () => ({ ...name, defaultValue: 30, inverted: true }),
    },
    {
      title: 'Read-only',
      description:
        'Keep it focusable and submitted, but stop drags, keys and screen reader adjustments.',
      props: () => ({ ...name, defaultValue: 60, readOnly: true }),
    },
    {
      title: 'Disabled',
      description:
        'Stop changes, remove its thumbs from the tab order and leave it out of its form.',
      props: () => ({ ...name, defaultValue: 60, disabled: true }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Slider renders the ui-sdk slider: a group around the thumbs, each with a visually hidden native range input that takes focus, and a hidden input for forms. Attributes such as id or aria-label reach the group.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['role="group"', 'Root', 'Groups the thumbs.'],
          ['type="range"', 'Thumb input', 'One per thumb, with its own value, min and max.'],
          ['aria-label', 'Thumb input', 'From thumbLabels, by index.'],
          ['aria-valuetext', 'Thumb input', 'The value read with format and locale.'],
        ],
      },
    },
    {
      title: 'Keyboard',
      description:
        'Tab moves through the thumbs in order. Arrow keys move one step, Page Up, Page Down and Shift with an arrow move by largeStep, and Home and End go to the bounds or as far as a neighbouring thumb lets it. In right-to-left text, and when inverted, ArrowRight moves toward the minimum.',
    },
    {
      title: 'Naming the slider',
      description:
        'A single thumb takes its name from a FormField, a Label or an aria-label. In a range, give each thumb its own name with thumbLabels, like "Minimum price", and name the group with a FormField or an aria-label.',
    },
    {
      title: 'Saving on commit',
      description:
        'valueChange runs on every step of a drag or a key. To save, listen to valueCommit, which runs once the pointer lifts or the key comes up.',
    },
  ],
  api: {
    props: [
      {
        name: 'modelValue',
        type: 'number | number[]',
        description: 'The value, for v-model: a number, or one number per thumb for a range.',
      },
      {
        name: 'defaultValue',
        type: 'number | number[]',
        description: 'The value at first, when uncontrolled. A form reset returns to it.',
      },
      {
        name: 'min',
        type: 'number',
        default: `${sliderDefaults.min}`,
        description: 'Lowest value.',
      },
      {
        name: 'max',
        type: 'number',
        default: `${sliderDefaults.max}`,
        description:
          'Highest value. When the steps from min do not land on it, the highest step below it is the end.',
      },
      {
        name: 'step',
        type: 'number',
        default: `${sliderDefaults.step}`,
        description: 'How far one step moves, from min.',
      },
      {
        name: 'largeStep',
        type: 'number',
        default: '10 steps',
        description: 'How far Page Up, Page Down and Shift with an arrow move.',
      },
      {
        name: 'minStepsBetweenThumbs',
        type: 'number',
        default: '0',
        description: 'How many steps apart neighbouring thumbs stay.',
      },
      {
        name: 'orientation',
        type: 'SliderOrientation',
        typeLink: '#slider-orientation',
        default: `'${sliderDefaults.orientation}'`,
        description: 'horizontal grows from the start; vertical grows upward.',
      },
      {
        name: 'inverted',
        type: 'boolean',
        default: 'false',
        description:
          'Grows from the end: the right, or the left in right-to-left text. Horizontal only.',
      },
      {
        name: 'format',
        type: 'NumberFormat',
        description:
          'How screen readers hear each value: Intl.NumberFormat options or a function of the value.',
      },
      {
        name: 'locale',
        type: 'string',
        description: 'Locale values are formatted in. Defaults to the one from provideLocale.',
      },
      {
        name: 'thumbLabels',
        type: 'string[]',
        description: 'Accessible name of each thumb, by index. Needed in a range.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${sliderDefaults.color}'`,
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom). Colors the filled part, the thumb border and the focus ring.',
      },
      {
        name: 'size',
        type: 'SliderSize',
        typeLink: '#slider-size',
        default: `'${sliderDefaults.size}'`,
        description: 'Track and thumb size. Inside a FormField, it defaults to the field size.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Stops focus and changes, and leaves it out of its form.',
      },
      {
        name: 'readOnly',
        type: 'boolean',
        default: 'false',
        description: 'Keeps it focusable and submitted, but stops changes.',
      },
      {
        name: 'required',
        type: 'boolean',
        default: 'false',
        description:
          'Marks it required with data-required. A slider always has a value, so it never blocks its form.',
      },
      {
        name: 'name',
        type: 'string',
        description: 'Name it submits under: the number, or a range as "start/end".',
      },
      {
        name: 'form',
        type: 'string',
        description: 'Id of a form to join, when it is not inside that form.',
      },
      {
        name: 'ui',
        type: 'SliderUi',
        typeLink: '#slider-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'update:modelValue',
        type: '(value: number | number[]) => void',
        description: 'Runs when the value changes. Not when the change is canceled.',
      },
      {
        name: 'valueChange',
        type: '(value: number | number[], details: SliderChangeDetails) => void',
        description:
          'Runs on every step of a drag or a key. details.reason says why (track-press, drag, step-key, accessibility-adjust, reset, restore or imperative), details.thumb which thumb moved, and details.cancel() stops it.',
      },
      {
        name: 'valueCommit',
        type: '(value: number | number[], details: SliderCommitDetails) => void',
        description:
          'Runs once an interaction that changed the value ends: the pointer lifts or the key comes up. For saving.',
      },
    ],
    slots: [
      {
        name: 'thumb',
        type: thumbState,
        typePre: true,
        description: 'Content inside each thumb, like a label that follows it.',
      },
    ],
    expose: [
      {
        name: 'getValue',
        type: '() => number | number[]',
        description: 'The value.',
      },
      {
        name: 'setValue',
        type: '(value: number | number[], options?: { reason?, event? }) => boolean',
        description:
          'Sets the value as a user would: clamped, snapped to the step and sorted. Returns false when the change is canceled.',
      },
      {
        name: 'focus',
        type: '(thumb?: number) => void',
        description: 'Moves focus to a thumb, the first by default.',
      },
    ],
    types: [
      {
        name: 'SliderSize',
        type: sliderSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SliderOrientation',
        type: sliderOrientations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SliderUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: 'role, data-orientation' },
          {
            name: 'control',
            type: '(state: SliderState) => HTMLAttributes',
            typeLink: '#slider-state',
            kept: 'data-orientation',
          },
          {
            name: 'track',
            type: '(state: SliderState) => HTMLAttributes',
            typeLink: '#slider-state',
            kept: 'data-orientation',
          },
          {
            name: 'indicator',
            type: '(state: SliderState) => HTMLAttributes',
            typeLink: '#slider-state',
            kept: 'data-orientation',
          },
          {
            name: 'thumb',
            type: '(state: SliderThumbState) => HTMLAttributes',
            typeLink: '#slider-thumb-state',
            kept: 'data-index',
          },
        ],
      },
      { name: 'SliderState', type: state, typePre: true },
      { name: 'SliderThumbState', type: thumbState, typePre: true },
      {
        name: 'SliderChangeDetails',
        type: "Pick<SliderValueChangeDetails, 'reason' | 'event' | 'source' | 'thumb' | 'cancel' | 'canceled'>",
      },
      {
        name: 'SliderCommitDetails',
        type: "Pick<SliderValueCommitDetails, 'reason' | 'event' | 'source' | 'thumb'>",
      },
      {
        name: 'SliderExpose',
        type: "Pick<SliderController, 'getValue' | 'setValue' | 'focus'>",
      },
    ],
  },
}

export default sliderDocs
