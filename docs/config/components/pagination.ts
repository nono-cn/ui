import { withSource, type ComponentDocConfig } from '@docs/config/component-docs'
import {
  buttonSizes,
  buttonVariantNames,
  Pagination,
  paginationDefaults,
  themeColors,
  themeRadii,
} from '@nono/ui'

const booleans = ['false', 'true']
const variants = (value: readonly string[]) => value.map((item) => `'${item}'`).join(' | ')

const linkContext = { state: 'PaginationLinkContext', stateLink: '#pagination-link-context' }
const linkContextSlot = { type: 'PaginationLinkContext', typeLink: '#pagination-link-context' }
const controlContextSlot = {
  type: 'PaginationControlContext',
  typeLink: '#pagination-control-context',
}

const toQuery = withSource('(page) => `?page=${page}`', (page: number) => `?page=${page}`)

const pagination: ComponentDocConfig = {
  slug: 'pagination',
  title: 'Pagination',
  description:
    'Page links with Previous and Next, that shorten long ranges with an ellipsis around the current page.',
  component: Pagination,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass total, the number of items, and pageSize, how many fit on a page. Bind the current page with v-model, or set defaultValue to leave it uncontrolled. Pages start at 1.',
      props: () => ({ total: 100, defaultValue: 1 }),
    },
  ],
  examples: [
    {
      title: 'Page size',
      description:
        'The page count is total divided by pageSize, rounded up and never below 1. Pass pageCount instead when you already know it.',
      controls: [
        {
          key: 'pageSize',
          label: 'Page size',
          type: 'select',
          options: ['5', '10', '20', '50'],
          default: String(paginationDefaults.pageSize),
        },
      ],
      props: (state) => ({ total: 120, pageSize: Number(state.pageSize), defaultValue: 2 }),
    },
    {
      title: 'Siblings and boundaries',
      description:
        'siblings is how many pages show on each side of the current one, boundaries how many always show at each end. The range keeps the same length on every page, so links do not shift under the pointer.',
      controls: [
        {
          key: 'siblings',
          label: 'Siblings',
          type: 'select',
          options: ['0', '1', '2', '3'],
          default: String(paginationDefaults.siblings),
        },
        {
          key: 'boundaries',
          label: 'Boundaries',
          type: 'select',
          options: ['0', '1', '2'],
          default: String(paginationDefaults.boundaries),
        },
      ],
      props: (state) => ({
        pageCount: 30,
        defaultValue: 15,
        siblings: Number(state.siblings),
        boundaries: Number(state.boundaries),
      }),
    },
    {
      title: 'Controls',
      description:
        'First, Previous, Next and Last show by default. At an end they stay focusable and report aria-disabled. Set showControls to false to leave only the pages.',
      controls: [
        {
          key: 'showControls',
          label: 'Show controls',
          type: 'select',
          options: booleans,
          default: 'false',
        },
      ],
      props: (state) => ({
        pageCount: 10,
        defaultValue: 5,
        showControls: state.showControls === 'true',
      }),
    },
    {
      title: 'Control content',
      description:
        'first, previous, next and last take Button props for each control, or Link props when to is set. A control with a label is no longer square. The slots of the same name replace the whole control and receive its attributes.',
      props: () => ({
        pageCount: 10,
        defaultValue: 5,
        previous: { label: 'Previous' },
        next: { label: 'Next' },
      }),
    },
    {
      title: 'Links',
      description:
        'Pass to, a function from a page to its URL, and pages and controls render as links.',
      props: () => ({ pageCount: 10, to: toQuery }),
    },
    {
      title: 'Appearance',
      description:
        'variant and color style every page and control, activeVariant and activeColor the current page. size and radius apply to all of them.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: buttonVariantNames,
          default: paginationDefaults.variant,
        },
        {
          key: 'activeVariant',
          label: 'Active variant',
          type: 'select',
          options: buttonVariantNames,
          default: paginationDefaults.activeVariant,
        },
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: themeColors,
          default: paginationDefaults.color,
        },
        {
          key: 'activeColor',
          label: 'Active color',
          type: 'select',
          options: themeColors,
          default: paginationDefaults.activeColor,
        },
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: buttonSizes,
          default: paginationDefaults.size,
        },
        {
          key: 'radius',
          label: 'Radius',
          type: 'select',
          options: themeRadii,
          default: paginationDefaults.radius,
        },
      ],
      props: (state) => ({
        pageCount: 10,
        defaultValue: 5,
        variant: state.variant!,
        activeVariant: state.activeVariant!,
        color: state.color!,
        activeColor: state.activeColor!,
        size: state.size!,
        radius: state.radius!,
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Pagination renders the ui-sdk pagination: a nav landmark around a list of pages. Pages and controls are buttons, or links when to is set.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['aria-label', 'Root', 'Names the landmark, "Pagination" in the current locale.'],
          ['aria-current="page"', 'Link', 'Set on the current page.'],
          [
            'aria-disabled="true"',
            'Control',
            'Set at the end a control goes to. Buttons stay in the tab order; links lose their href.',
          ],
          ['aria-label', 'Control', '"First page", "Previous page", "Next page" or "Last page".'],
          ['aria-hidden="true"', 'Ellipsis', 'Hides the gaps, since the links name the pages.'],
        ],
      },
    },
    {
      title: 'Keyboard',
      description:
        'Every page and control is a tab stop, activated with Enter, or Space as a button. Focus stays on the pressed page or control while the range moves around it.',
    },
    {
      title: 'Labelling',
      description:
        'Pass aria-label to name the landmark when a page has more than one pagination, and ui.first, ui.previous, ui.next or ui.last to rename a control.',
    },
  ],
  api: {
    props: [
      {
        name: 'modelValue',
        type: 'number',
        description: 'The current page, from 1, for v-model.',
      },
      {
        name: 'defaultValue',
        type: 'number',
        default: '1',
        description: 'The page it starts on when uncontrolled.',
      },
      {
        name: 'total',
        type: 'number',
        description: 'How many items there are. With pageSize, sets the page count.',
      },
      {
        name: 'pageSize',
        type: 'number',
        default: String(paginationDefaults.pageSize),
        description: 'How many items fit on a page, with total.',
      },
      {
        name: 'pageCount',
        type: 'number',
        description: 'How many pages there are. Use it instead of total and pageSize.',
      },
      {
        name: 'siblings',
        type: 'number',
        default: String(paginationDefaults.siblings),
        description: 'How many pages show on each side of the current one.',
      },
      {
        name: 'boundaries',
        type: 'number',
        default: String(paginationDefaults.boundaries),
        description: 'How many pages always show at each end.',
      },
      {
        name: 'to',
        type: '(page: number) => string',
        description: 'The URL of a page. With it, pages and controls are links.',
      },
      {
        name: 'showControls',
        type: 'boolean',
        default: String(paginationDefaults.showControls),
        description: 'Shows the First, Previous, Next and Last controls.',
      },
      {
        name: 'first',
        type: 'PaginationControlProps',
        description:
          'Button props of the First control, or Link props when to is set. Its icon defaults to ' +
          `'${paginationDefaults.firstIcon}'.`,
      },
      {
        name: 'previous',
        type: 'PaginationControlProps',
        description:
          'Button props of the Previous control, or Link props when to is set. Its icon defaults to ' +
          `'${paginationDefaults.previousIcon}'.`,
      },
      {
        name: 'next',
        type: 'PaginationControlProps',
        description:
          'Button props of the Next control, or Link props when to is set. Its icon defaults to ' +
          `'${paginationDefaults.nextIcon}'.`,
      },
      {
        name: 'last',
        type: 'PaginationControlProps',
        description:
          'Button props of the Last control, or Link props when to is set. Its icon defaults to ' +
          `'${paginationDefaults.lastIcon}'.`,
      },
      {
        name: 'ellipsisIcon',
        type: 'IconName',
        default: `'${paginationDefaults.ellipsisIcon}'`,
        description: 'Icon of each gap in the range.',
      },
      {
        name: 'variant',
        type: variants(buttonVariantNames),
        default: `'${paginationDefaults.variant}'`,
        description: 'Variant of the pages and controls. See Button.',
      },
      {
        name: 'activeVariant',
        type: variants(buttonVariantNames),
        default: `'${paginationDefaults.activeVariant}'`,
        description: 'Variant of the current page.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${paginationDefaults.color}'`,
        description: 'Color of the pages and controls. See Button.',
      },
      {
        name: 'activeColor',
        type: 'string',
        default: `'${paginationDefaults.activeColor}'`,
        description: 'Color of the current page.',
      },
      {
        name: 'size',
        type: variants(buttonSizes),
        default: `'${paginationDefaults.size}'`,
        description: 'Size of the pages, controls and gaps.',
      },
      {
        name: 'radius',
        type: 'string | number',
        default: `'${paginationDefaults.radius}'`,
        description: 'Radius of the pages and controls. See Button.',
      },
      {
        name: 'ui',
        type: 'PaginationUi',
        typeLink: '#ui',
        description: 'HTML attributes for each node. ui.link receives each page. See UI.',
      },
    ],
    configs: [
      {
        id: 'pagination-link-context',
        title: 'PaginationLinkContext',
        rows: [
          { name: 'page', type: 'number', description: 'The page the link goes to.' },
          { name: 'current', type: 'boolean', description: 'Whether it is the current page.' },
        ],
      },
      {
        id: 'pagination-control-context',
        title: 'PaginationControlContext',
        rows: [
          { name: 'page', type: 'number', description: 'The page the control goes to.' },
          {
            name: 'disabled',
            type: 'boolean',
            description: 'Whether it is at the end it goes to, so it does nothing.',
          },
        ],
      },
    ],
    emits: [
      {
        name: 'update:modelValue',
        type: '(page: number) => void',
        description: 'Runs when the page changes. Not when the change is canceled.',
      },
      {
        name: 'pageChange',
        type: '(page: number, details: PaginationPageChangeDetails) => void',
        description:
          'Runs before a change. details.reason says why (item-press, previous-press, next-press, first-press, last-press or imperative), and details.cancel() stops it, along with a link navigation.',
      },
    ],
    ui: [
      { node: 'root', tag: 'nav' },
      { node: 'list', tag: 'ul' },
      { node: 'item', tag: 'li' },
      { node: 'link', tag: 'button | a', ...linkContext, kept: 'aria-current, href' },
      { node: 'ellipsis', tag: 'span', kept: 'aria-hidden' },
      { node: 'ellipsisIcon', tag: 'svg' },
      { node: 'first', tag: 'button | a', kept: 'aria-disabled, href' },
      { node: 'previous', tag: 'button | a', kept: 'aria-disabled, href' },
      { node: 'next', tag: 'button | a', kept: 'aria-disabled, href' },
      { node: 'last', tag: 'button | a', kept: 'aria-disabled, href' },
    ],
    slots: [
      {
        name: 'item',
        ...linkContextSlot,
        description: 'Replaces each page link. Its root element receives the link attributes.',
      },
      { name: 'ellipsis', type: '-', description: 'Content of each gap; replaces the icon.' },
      {
        name: 'first',
        ...controlContextSlot,
        description:
          'Replaces the First control. Its root element receives the control attributes.',
      },
      {
        name: 'previous',
        ...controlContextSlot,
        description:
          'Replaces the Previous control. Its root element receives the control attributes.',
      },
      {
        name: 'next',
        ...controlContextSlot,
        description: 'Replaces the Next control. Its root element receives the control attributes.',
      },
      {
        name: 'last',
        ...controlContextSlot,
        description: 'Replaces the Last control. Its root element receives the control attributes.',
      },
    ],
    expose: [
      { name: 'getPage', type: '() => number', description: 'The current page, from 1.' },
      { name: 'getPageCount', type: '() => number', description: 'How many pages there are.' },
      {
        name: 'setPage',
        type: '(page: number, options?: { reason?, event? }) => boolean',
        description:
          'Goes to a page, clamped to the range. Returns false when canceled or already there.',
      },
      {
        name: 'next',
        type: '(options?: { reason?, event? }) => boolean',
        description: 'Goes to the next page. Returns false on the last page.',
      },
      {
        name: 'previous',
        type: '(options?: { reason?, event? }) => boolean',
        description: 'Goes to the previous page. Returns false on the first page.',
      },
      {
        name: 'first',
        type: '(options?: { reason?, event? }) => boolean',
        description: 'Goes to the first page.',
      },
      {
        name: 'last',
        type: '(options?: { reason?, event? }) => boolean',
        description: 'Goes to the last page.',
      },
    ],
  },
}

export default pagination
