import {
  uiInfo,
  type ComponentDocConfig,
  type ExampleProps,
  type ExampleState,
} from '@docs/config/component-docs'
import { iconNames, Marker, markerDefaults, markerVariantNames } from '@nono/ui'

const booleans = ['false', 'true']
const icons = ['none', ...iconNames]
const elements = ['div', 'a', 'button']
const width = 'max-w-sm'

function icon(state: ExampleState): ExampleProps {
  return state.icon && state.icon !== 'none' ? { icon: state.icon } : {}
}

function element(state: ExampleState): ExampleProps {
  if (state.as === 'a') return { as: 'a', href: '#' }
  if (state.as === 'button') return { as: 'button', type: 'button' }
  return {}
}

const marker: ComponentDocConfig = {
  slug: 'marker',
  title: 'Marker',
  description:
    'An inline status, system note, bordered row or labeled separator in a conversation or log.',
  component: Marker,
  usage: [
    {
      title: 'Basic usage',
      description: 'Pass the text with the label prop, or put it in the label slot.',
      props: () => ({ label: 'A marker for inline notes.' }),
    },
  ],
  examples: [
    {
      title: 'Variant',
      description:
        'Plain is an inline row, border adds a rule under the row and separator draws a line on each side of the label.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: markerVariantNames,
          default: 'separator',
        },
      ],
      props: (state) => ({
        label: 'Conversation compacted',
        variant: state.variant!,
        class: width,
      }),
    },
    {
      title: 'Icon',
      description: 'Place a decorative icon before the label. The icon slot replaces it.',
      controls: [{ key: 'icon', label: 'Icon', type: 'select', options: icons, default: 'search' }],
      props: (state) => ({ label: 'Reviewed 8 related files', ...icon(state) }),
    },
    {
      title: 'Loading',
      description:
        'Show a spinner in place of the icon while a step runs; loadingIcon picks another icon. While loading the root has role="status", so updates to the text are announced.',
      controls: [
        { key: 'loading', label: 'Loading', type: 'select', options: booleans, default: 'true' },
        {
          key: 'loadingIcon',
          label: 'Loading icon',
          type: 'select',
          options: iconNames,
          default: markerDefaults.loadingIcon,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: markerVariantNames,
          default: markerDefaults.variant,
        },
      ],
      props: (state) => ({
        label: state.loading === 'true' ? 'Running tests' : 'Tests passed',
        icon: 'check',
        loading: state.loading === 'true',
        loadingIcon: state.loadingIcon,
        variant: state.variant!,
        class: width,
      }),
    },
    {
      title: 'Shimmer',
      description:
        'While loading, the label gets the shimmer class, which sweeps a highlight across the text. Add the class yourself through ui or inside the label slot to use it without the spinner. It stays still when the user prefers reduced motion.',
      props: () => ({
        label: 'Thinking...',
        role: 'status',
        ui: { label: () => ({ class: 'shimmer' }) },
      }),
    },
    {
      title: 'Element',
      description:
        'Render the root as a link or a button with as. Attributes such as href or type reach that element. Links underline on hover.',
      controls: [
        { key: 'as', label: 'As', type: 'select', options: elements, default: 'a' },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: markerVariantNames,
          default: markerDefaults.variant,
        },
      ],
      props: (state) => ({
        label: 'View the pull request',
        icon: 'fileText',
        variant: state.variant!,
        class: width,
        ...element(state),
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Marker renders a div with no role, read as part of the surrounding content. While loading it gets role="status", which a role passed as an attribute or through ui does not replace. Other attributes passed to Marker reach the root and override it.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['div', 'Root', 'Element of the root, or the element set with as.'],
          [
            'role="status"',
            'Root',
            'Set while loading, so assistive technology announces updates to the text of a running step. Without loading, a role you pass is used.',
          ],
          [
            'aria-hidden="true"',
            'Leading',
            'The node around the icon, the loading icon and their slots is hidden, so the label must carry the meaning. An icon-only marker needs an aria-label on the root.',
          ],
        ],
      },
    },
    {
      title: 'Separators',
      description:
        'Do not set role="separator" on the separator variant: a separator takes its name from aria-label and its content is presentational, so the visible label would not be announced.',
    },
    {
      title: 'Icon only',
      description:
        'A marker without a label has no text to read. Give it an aria-label, or keep visible text.',
    },
    {
      title: 'Interactive markers',
      description:
        'Use as="a" with an href, or as="button", so the marker is focusable and works with the keyboard. Its accessible name comes from the label.',
    },
  ],
  api: {
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Text of the marker. The label slot replaces it.',
      },
      {
        name: 'icon',
        type: 'IconName',
        description: 'Decorative icon before the label; the icon slot replaces it.',
      },
      {
        name: 'variant',
        type: 'MarkerVariant',
        typeLink: '#marker-variant',
        default: `'${markerDefaults.variant}'`,
        description:
          'Layout of the marker: an inline row, a row with a rule under it, or a label between two lines.',
      },
      {
        name: 'loading',
        type: 'boolean',
        default: String(markerDefaults.loading),
        description:
          'Shows loadingIcon, or the loading slot, in place of the icon, adds the shimmer class to the label and sets role="status" on the root, over any role you pass.',
      },
      {
        name: 'loadingIcon',
        type: 'IconName',
        default: `'${markerDefaults.loadingIcon}'`,
        description: 'Spinning icon shown while loading.',
      },
      {
        name: 'as',
        type: 'string | Component',
        default: `'${markerDefaults.as}'`,
        description:
          'Element or component of the root, such as a, button or RouterLink. Links and buttons get hover and focus styles.',
      },
      {
        name: 'ui',
        type: 'MarkerUi',
        typeLink: '#marker-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'label',
        type: '-',
        description: 'Content of the label node; replaces the label text.',
      },
      {
        name: 'icon',
        type: '-',
        description: 'Decorative content before the label; overrides the icon fallback.',
      },
      {
        name: 'loading',
        type: '-',
        description: 'Content shown while loading; overrides the spinner.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'MarkerVariant',
        type: markerVariantNames.map((variant) => `'${variant}'`).join(' | '),
        description:
          'Layout of the marker: an inline row, a row with a rule under it, or a label between two lines.',
      },
      {
        name: 'MarkerUi',
        type: `{
  root?: () => HTMLAttributes
  leading?: () => HTMLAttributes
  icon?: () => HTMLAttributes
  loadingIcon?: () => HTMLAttributes
  label?: () => HTMLAttributes
}`,
        typePre: true,
        description:
          'HTML attributes for each node. root is a div or the element set with as, leading and label are span, icon and loadingIcon are svg.',
        info: uiInfo,
        kept: [
          { node: 'root', attrs: 'role (while loading)' },
          { node: 'leading', attrs: 'aria-hidden' },
          { node: 'icon', attrs: '—' },
          { node: 'loadingIcon', attrs: '—' },
          { node: 'label', attrs: '—' },
        ],
      },
    ],
  },
}

export default marker
