import { type ComponentDocConfig, type ExampleValue, withSource } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import {
  type GaugeLabelDetails,
  Icon,
  Progress,
  progressAnimations,
  progressDefaults,
  progressOrientations,
  progressRootAttrsExclude,
  progressSizes,
  type ProgressState,
  progressStatuses,
  progressValueAttrsExclude,
} from '@nono/ui'

const booleans = ['false', 'true']

const state = `{
  value: number | null
  percent: number | null
  status: ProgressStatus
  min: number
  max: number
}`

const labelDetails = `{
  formatted: string
  percent: number | null
  min: number
  max: number
}`

const valueState = `{
  value: number | null
  percent: number | null
  status: ProgressStatus
  min: number
  max: number
  text: string
}`

const formats: Record<string, ExampleValue> = {
  percent: { style: 'percent', maximumFractionDigits: 1 },
  gigabytes: { style: 'unit', unit: 'gigabyte' },
  function: withSource('(value) => `${value} of 8 GB`', (value: number) => `${value} of 8 GB`),
}

const progress: ComponentDocConfig = {
  slug: 'progress',
  title: 'Progress',
  description:
    'Shows how far a task has come, like an upload or an export, or that it is under way when how far is unknown.',
  component: Progress,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Set value between min and max. Name it with label or an aria-label, and add showValue to show the formatted value.',
      props: () => ({ value: 60, label: 'Exporting video', showValue: true }),
    },
  ],
  examples: [
    {
      title: 'Value',
      description:
        'How far the task has come. With null, the default, that is unknown: the bar is indeterminate and moves instead of filling.',
      controls: [
        {
          key: 'value',
          label: 'Value',
          type: 'select',
          options: ['null', '0', '25', '50', '75', '100'],
          default: '50',
        },
      ],
      props: (state) => ({
        ...(state.value === 'null' ? {} : { value: Number(state.value) }),
        label: 'Uploading',
        showValue: true,
      }),
    },
    {
      title: 'Min and max',
      description:
        'Set the bounds of value to count in your own units. The bar and the percentage follow where value sits between them.',
      controls: [
        {
          key: 'min',
          label: 'Min',
          type: 'select',
          options: ['0', '50'],
          default: '50',
        },
        {
          key: 'max',
          label: 'Max',
          type: 'select',
          options: ['100', '200'],
          default: '100',
        },
      ],
      props: (state) => ({
        value: 75,
        min: Number(state.min),
        max: Number(state.max),
        label: 'Uploading',
        showValue: true,
      }),
    },
    {
      title: 'Format',
      description:
        'Pass Intl.NumberFormat options, or a function for custom text. A percent style, the default, writes where value sits between min and max; any other writes the value itself. Screen readers hear the same text.',
      controls: [
        {
          key: 'format',
          label: 'Format',
          type: 'select',
          options: Object.keys(formats),
          default: 'gigabytes',
        },
      ],
      props: (state) => ({
        value: 2.5,
        max: 8,
        format: formats[state.format!]!,
        label: 'Downloading',
        showValue: true,
      }),
    },
    {
      title: 'Locale',
      description:
        'The value is written in the locale of the app, from provideLocale. Set locale to use another one in a single bar.',
      controls: [
        {
          key: 'locale',
          label: 'Locale',
          type: 'select',
          options: ['en', 'de', 'fr', 'ar-EG'],
          default: 'de',
        },
      ],
      props: (state) => ({
        value: 45.5,
        format: { style: 'percent', maximumFractionDigits: 1 },
        locale: state.locale!,
        label: 'Uploading',
        showValue: true,
      }),
    },
    {
      title: 'Text for screen readers',
      description:
        'Write what screen readers hear with getValueLabel, when the formatted value says too little. The text on screen does not change.',
      props: () => ({
        value: 3,
        max: 12,
        label: 'Uploading photos',
        showValue: true,
        getValueLabel: withSource(
          '(value, { max }) => `${value} of ${max} photos`',
          (value: number | null, { max }: GaugeLabelDetails) => `${value} of ${max} photos`,
        ),
      }),
    },
    {
      title: 'Label',
      description:
        'Shows above the bar and names it. A long one is cut with an ellipsis. Without a visible label, name the bar with an aria-label.',
      controls: [
        {
          key: 'name',
          label: 'Name',
          type: 'select',
          options: ['label', 'aria-label'],
          default: 'label',
        },
      ],
      props: (state) => ({ value: 60, [state.name!]: 'Exporting video' }),
    },
    {
      title: 'Show value',
      description: 'Shows the formatted value above the bar, at the end of the row of the label.',
      controls: [
        {
          key: 'showValue',
          label: 'Show value',
          type: 'select',
          options: booleans,
          default: 'true',
        },
      ],
      props: (state) => ({
        value: 60,
        label: 'Exporting video',
        showValue: state.showValue === 'true',
      }),
    },
    {
      title: 'Color',
      description: 'Choose a palette token or a custom one for the indicator.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: 'success',
        },
      ],
      props: (state) => ({
        value: 60,
        label: 'Exporting video',
        showValue: true,
        color: state.color!,
      }),
    },
    {
      title: 'Size',
      description: 'Sets the thickness of the bar and the size of its text.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: progressSizes,
          default: 'lg',
        },
      ],
      props: (state) => ({
        value: 60,
        label: 'Exporting video',
        showValue: true,
        size: state.size!,
      }),
    },
    {
      title: 'Orientation',
      description:
        'A vertical bar fills from the bottom and is as tall as its container, so give it a height.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: progressOrientations,
          default: 'vertical',
        },
      ],
      props: (state) => ({
        value: 60,
        label: 'Battery',
        showValue: true,
        orientation: state.orientation!,
        class: state.orientation === 'vertical' ? 'h-48' : '',
      }),
    },
    {
      title: 'Inverted',
      description:
        'Fills from the other end: the right, or the left in right-to-left text, and the top when vertical.',
      controls: [
        {
          key: 'inverted',
          label: 'Inverted',
          type: 'select',
          options: booleans,
          default: 'true',
        },
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: progressOrientations,
          default: progressDefaults.orientation,
        },
      ],
      props: (state) => ({
        value: 40,
        label: 'Time left',
        showValue: true,
        inverted: state.inverted === 'true',
        orientation: state.orientation!,
        class: state.orientation === 'vertical' ? 'h-48' : '',
      }),
    },
    {
      title: 'Animation',
      description:
        'How the bar moves while indeterminate. Carousel runs the way the bar fills and carousel-inverse the opposite way, so inverted turns them around.',
      controls: [
        {
          key: 'animation',
          label: 'Animation',
          type: 'select',
          options: progressAnimations,
          default: progressDefaults.animation,
        },
        {
          key: 'inverted',
          label: 'Inverted',
          type: 'select',
          options: booleans,
          default: 'false',
        },
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: progressOrientations,
          default: progressDefaults.orientation,
        },
      ],
      props: (state) => ({
        label: 'Loading',
        animation: state.animation!,
        inverted: state.inverted === 'true',
        orientation: state.orientation!,
        class: state.orientation === 'vertical' ? 'h-48' : '',
      }),
    },
    {
      title: 'Label slot',
      description:
        'Put more than text in the label, such as an icon. It still names the bar, and receives its state.',
      props: () => ({ value: 60, showValue: true }),
      slot: {
        slot: 'label',
        name: 'span',
        component: 'span',
        props: { class: 'flex items-center gap-1.5' },
        children: [
          { name: 'Icon', component: Icon, props: { name: 'fileText', size: 'sm' } },
          { text: 'report.pdf' },
        ],
      },
    },
    {
      title: 'Value slot',
      description:
        'Replaces the formatted value on screen, with no need for showValue. It receives the state of the bar and the formatted value as text. Screen readers still hear the formatted value.',
      props: () => ({ value: 3, max: 5, label: 'Uploading files' }),
      slot: { slot: 'value', text: '3 of 5 files' },
    },
    {
      title: 'Customize nodes',
      description:
        'Pass attributes to each node with ui, a function that receives the state of the bar. Here the indicator slides to each new value, and turns green with the value once complete. Nodes are also marked with data-indeterminate, data-progressing or data-complete.',
      controls: [
        {
          key: 'value',
          label: 'Value',
          type: 'select',
          options: ['0', '25', '50', '75', '100'],
          default: '75',
        },
      ],
      props: (state) => ({
        value: Number(state.value),
        label: 'Backup',
        showValue: true,
        ui: {
          value: withSource(
            "({ status }) => ({ class: status === 'complete' ? 'text-(--success-text)' : '' })",
            ({ status }: ProgressState) => ({
              class: status === 'complete' ? 'text-(--success-text)' : '',
            }),
          ),
          indicator: () => ({
            class:
              'transition-[width] duration-300 ease-out motion-reduce:transition-none data-complete:bg-(--success)',
          }),
        },
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Progress is a native div announced as a progress bar. Attributes passed to Progress, such as id or aria-label, reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['role="progressbar"', 'Root', 'The bar.'],
          ['aria-valuemin, aria-valuemax', 'Root', 'min and max.'],
          [
            'aria-valuenow',
            'Root',
            'The value, kept between min and max. Left out while indeterminate.',
          ],
          ['aria-valuetext', 'Root', 'The formatted value, or getValueLabel when set.'],
          [
            'aria-labelledby',
            'Root',
            'Points to the label when there is one, unless you pass an aria-label.',
          ],
          ['aria-hidden="true"', 'Value', 'The bar already reads the value.'],
        ],
      },
    },
    {
      title: 'Naming the bar',
      description:
        'Pass label, use the label slot, or pass an aria-label. The visible value is hidden from screen readers, as the bar already reads it.',
    },
    {
      title: 'Reduced motion',
      description:
        'With reduced motion, the indicator of an indeterminate bar covers the track and pulses instead of moving.',
    },
  ],
  api: {
    props: [
      {
        name: 'value',
        type: 'number | null',
        default: 'null',
        description:
          'How far the task has come, between min and max. null means under way but unknown: the bar is indeterminate.',
      },
      {
        name: 'min',
        type: 'number',
        default: String(progressDefaults.min),
        description: 'The lowest value.',
      },
      {
        name: 'max',
        type: 'number',
        default: String(progressDefaults.max),
        description: 'The highest value. The bar is complete once value reaches it.',
      },
      {
        name: 'format',
        type: 'NumberFormat',
        typeLink: '#number-format',
        default: "{ style: 'percent' }",
        description:
          'How the value reads, on screen and for screen readers. A percent style shows where the value sits between min and max; any other style shows the value itself.',
      },
      {
        name: 'locale',
        type: 'string',
        description: 'Locale the value is formatted in. Defaults to the one from provideLocale.',
      },
      {
        name: 'getValueLabel',
        type: '(value: number | null, details: GaugeLabelDetails) => string',
        typeLink: '#gauge-label-details',
        description:
          'What screen readers hear for the value, when the formatted one says too little, like "3 of 12 files". details holds formatted, percent, min and max.',
      },
      { name: 'label', type: 'string', description: 'Visible name of the bar.' },
      {
        name: 'showValue',
        type: 'boolean',
        default: 'false',
        description: 'Shows the formatted value next to the label.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${progressDefaults.color}'`,
        description:
          'Theme token such as primary or success, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom). Colors the indicator.',
      },
      {
        name: 'size',
        type: 'ProgressSize',
        typeLink: '#progress-size',
        default: `'${progressDefaults.size}'`,
        description: 'Thickness of the bar and size of its text.',
      },
      {
        name: 'orientation',
        type: 'ProgressOrientation',
        typeLink: '#progress-orientation',
        default: `'${progressDefaults.orientation}'`,
        description: 'horizontal fills from the start; vertical fills from the bottom.',
      },
      {
        name: 'inverted',
        type: 'boolean',
        default: 'false',
        description:
          'Fills from the other end, and runs the indeterminate animation the other way.',
      },
      {
        name: 'animation',
        type: 'ProgressAnimation',
        typeLink: '#progress-animation',
        default: `'${progressDefaults.animation}'`,
        description:
          'How the bar moves while indeterminate, relative to the end it fills from: carousel runs the way it fills, carousel-inverse the opposite way.',
      },
      {
        name: 'ui',
        type: 'ProgressUi',
        typeLink: '#progress-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'label',
        type: 'ProgressState',
        typeLink: '#progress-state',
        description: 'Content of the label; overrides label.',
      },
      {
        name: 'value',
        type: 'ProgressValueState',
        typeLink: '#progress-value-state',
        description: 'Content of the value; overrides the formatted text, which comes as text.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'ProgressSize',
        type: progressSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'ProgressOrientation',
        type: progressOrientations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'ProgressAnimation',
        type: progressAnimations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'ProgressStatus',
        type: progressStatuses.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'NumberFormat',
        type: 'Intl.NumberFormatOptions | ((value: number) => string)',
      },
      { name: 'GaugeLabelDetails', type: labelDetails, typePre: true },
      {
        name: 'ProgressUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: progressRootAttrsExclude.join(', ') },
          {
            name: 'label',
            type: '(state: ProgressState) => HTMLAttributes',
            typeLink: '#progress-state',
            kept: '—',
          },
          {
            name: 'value',
            type: '(state: ProgressValueState) => HTMLAttributes',
            typeLink: '#progress-value-state',
            kept: progressValueAttrsExclude.join(', '),
          },
          {
            name: 'track',
            type: '(state: ProgressState) => HTMLAttributes',
            typeLink: '#progress-state',
            kept: '—',
          },
          {
            name: 'indicator',
            type: '(state: ProgressState) => HTMLAttributes',
            typeLink: '#progress-state',
            kept: '—',
          },
        ],
      },
      {
        name: 'ProgressState',
        type: state,
        typePre: true,
      },
      {
        name: 'ProgressValueState',
        type: valueState,
        typePre: true,
      },
    ],
  },
}

export default progress
