import { type ComponentDocConfig } from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import {
  iconAttrsExclude,
  IconTile,
  iconNames,
  iconTileDefaults,
  iconTileSizes,
  iconTileVariantNames,
} from '@nono/ui'

const iconTile: ComponentDocConfig = {
  slug: 'icon-tile',
  title: 'IconTile',
  description: 'A square tile that frames an icon, for lists, cards and empty states.',
  component: IconTile,
  usage: [
    {
      title: 'Basic usage',
      description: 'Pass the icon with the icon prop, or put any content in the default slot.',
      props: () => ({ icon: 'heart' }),
    },
  ],
  examples: [
    {
      title: 'Variant',
      description:
        'Choose how much visual weight the tile has. Frame insets a card inside a muted ring.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: iconTileVariantNames,
          default: 'frame',
        },
      ],
      props: (state) => ({ icon: 'heart', variant: state.variant! }),
    },
    {
      title: 'Color',
      description:
        'Choose a palette token or a custom one. Elevated fills with it, except neutral, which stays muted. Frame keeps its neutral colors.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: iconTileDefaults.color,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: iconTileVariantNames,
          default: iconTileDefaults.variant,
        },
      ],
      props: (state) => ({
        icon: 'heart',
        color: state.color!,
        variant: state.variant!,
      }),
    },
    {
      title: 'Size',
      description: 'Adjust the box and icon size. The frame inset follows the size.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: iconTileSizes,
          default: iconTileDefaults.size,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: iconTileVariantNames,
          default: 'frame',
        },
      ],
      props: (state) => ({ icon: 'heart', size: state.size!, variant: state.variant! }),
    },
    {
      title: 'Icon',
      description: 'Pick any icon from the library. Its size follows the tile size.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: iconNames,
          default: 'heart',
        },
      ],
      props: (state) => ({ icon: state.icon! }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'IconTile renders a span with no role. Attributes passed to IconTile reach that element.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['span', 'Root', 'Inline element with no role.'],
          ['aria-hidden="true"', 'Icon', 'The icon is decorative.'],
        ],
      },
    },
    {
      title: 'Meaning',
      description:
        'The tile is usually decorative next to a visible label. When it is the only content, pass role="img" and aria-label.',
    },
  ],
  api: {
    props: [
      { name: 'icon', type: 'IconName', description: 'Icon shown in the tile.' },
      {
        name: 'variant',
        type: 'IconTileVariant',
        typeLink: '#icon-tile-variant',
        default: `'${iconTileDefaults.variant}'`,
        description: 'Visual weight of the tile.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${iconTileDefaults.color}'`,
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom). Elevated fills with it, except neutral, which stays muted. Frame ignores it.',
      },
      {
        name: 'size',
        type: 'IconTileSize',
        typeLink: '#icon-tile-size',
        default: `'${iconTileDefaults.size}'`,
        description: 'Box and icon size of the tile.',
      },
      {
        name: 'ui',
        type: 'IconTileUi',
        typeLink: '#icon-tile-ui',
        description: 'HTML attributes for the root and the icon.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'Tile content; overrides the icon.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'IconTileVariant',
        type: iconTileVariantNames.map((variant) => `'${variant}'`).join(' | '),
      },
      {
        name: 'IconTileSize',
        type: iconTileSizes.map((size) => `'${size}'`).join(' | '),
      },
      {
        name: 'IconTileUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          { name: 'icon', type: '() => HTMLAttributes', kept: iconAttrsExclude.join(', ') },
        ],
      },
    ],
  },
}

export default iconTile
