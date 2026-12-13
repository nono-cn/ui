import { type ComponentDocConfig } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import {
  Separator,
  separatorAttrsExclude,
  separatorDefaults,
  separatorOrientations,
  separatorPositions,
  separatorSizes,
  separatorTypes,
} from '@nono/ui'

const booleans = ['false', 'true']

const separator: ComponentDocConfig = {
  slug: 'separator',
  title: 'Separator',
  description: 'Divides groups of content with a horizontal or vertical line.',
  component: Separator,
  usage: [
    {
      title: 'Basic usage',
      description: 'Put a separator between two groups of content.',
      props: () => ({}),
    },
  ],
  examples: [
    {
      title: 'Color',
      description:
        'Without a color the line uses the border color. Choose a palette token or a custom one to color it.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: ['none', ...exampleColors],
          default: 'none',
        },
      ],
      props: (state) => ({ ...(state.color === 'none' ? {} : { color: state.color! }) }),
    },
    {
      title: 'Type',
      description: 'Choose a solid, dashed or dotted line.',
      controls: [
        {
          key: 'type',
          label: 'Type',
          type: 'select',
          options: separatorTypes,
          default: separatorDefaults.type,
        },
      ],
      props: (state) => ({ type: state.type!, size: 'md' }),
    },
    {
      title: 'Size',
      description: 'Adjust the thickness of the line.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: separatorSizes,
          default: separatorDefaults.size,
        },
      ],
      props: (state) => ({ size: state.size! }),
    },
    {
      title: 'Orientation',
      description: 'A vertical separator divides items in a row and takes the row’s height.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: separatorOrientations,
          default: 'vertical',
        },
      ],
      props: (state) => ({ orientation: state.orientation! }),
    },
    {
      title: 'Label',
      description: 'Place a label over the line. The default slot replaces it.',
      controls: [
        {
          key: 'position',
          label: 'Position',
          type: 'select',
          options: separatorPositions,
          default: separatorDefaults.position,
        },
      ],
      props: (state) => ({ label: 'or', position: state.position! }),
    },
    {
      title: 'Decorative',
      description:
        'A decorative separator is hidden from assistive technology. Set decorative to false when the division carries meaning.',
      controls: [
        {
          key: 'decorative',
          label: 'Decorative',
          type: 'select',
          options: booleans,
          default: 'false',
        },
      ],
      props: (state) => ({ decorative: state.decorative === 'true' }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Separator renders the ui-sdk separator, a div that never takes focus. It is decorative by default. Attributes passed to Separator reach that element.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['role="none"', 'Root', 'Set while decorative is true, so screen readers skip the line.'],
          ['role="separator"', 'Root', 'Set when decorative is false.'],
          ['aria-orientation', 'Root', 'Orientation of a separator that is not decorative.'],
        ],
      },
    },
    {
      title: 'Labels',
      description:
        'A separator with role="separator" is announced as a single element, so screen readers may skip a label inside it. If the label matters, such as "or" between two options, repeat it in the content around the separator.',
    },
  ],
  api: {
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Text over the line. The default slot replaces it.',
      },
      {
        name: 'orientation',
        type: 'SeparatorOrientation',
        typeLink: '#separator-orientation',
        default: `'${separatorDefaults.orientation}'`,
        description: 'Which way the line runs.',
      },
      {
        name: 'decorative',
        type: 'boolean',
        default: String(separatorDefaults.decorative),
        description:
          'Hides the separator from assistive technology with role="none". Set it to false to use role="separator".',
      },
      {
        name: 'type',
        type: 'SeparatorType',
        typeLink: '#separator-type',
        default: `'${separatorDefaults.type}'`,
        description: 'Style of the line.',
      },
      {
        name: 'size',
        type: 'SeparatorSize',
        typeLink: '#separator-size',
        default: `'${separatorDefaults.size}'`,
        description: 'Thickness of the line.',
      },
      {
        name: 'color',
        type: 'string',
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom). The line takes its -text shade. Without it, or with a value that is not a token, the line uses the border color.',
      },
      {
        name: 'position',
        type: 'SeparatorPosition',
        typeLink: '#separator-position',
        default: `'${separatorDefaults.position}'`,
        description: 'Alignment of the label or default slot content along the line.',
      },
      {
        name: 'ui',
        type: 'SeparatorUi',
        typeLink: '#separator-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'Content over the line; overrides the label fallback.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'SeparatorOrientation',
        type: separatorOrientations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SeparatorType',
        type: separatorTypes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SeparatorSize',
        type: separatorSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SeparatorPosition',
        type: separatorPositions.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'SeparatorUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: separatorAttrsExclude.join(', ') },
          { name: 'label', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default separator
