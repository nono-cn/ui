import { type ComponentDocConfig, type ExampleSlotContent } from '@docs/config/component-docs'
import { Badge, Link, Marquee, marqueeDefaults, marqueeOrientations } from '@nono/ui'

const booleans = ['false', 'true']

const width = 'w-full max-w-lg'

const badges: ExampleSlotContent[] = [
  'Vue',
  'Vite',
  'Tailwind CSS',
  'TypeScript',
  'Vitest',
  'Playwright',
].map((label) => ({
  name: 'Badge',
  component: Badge,
  props: { label, variant: 'outline', color: 'neutral', size: 'lg' },
}))

const links: ExampleSlotContent[] = ['Changelog', 'Roadmap', 'Pricing', 'Blog'].map((label) => ({
  name: 'Link',
  component: Link,
  props: { label, href: `#${label.toLowerCase()}`, variant: 'link' },
}))

const itemState = `{
  clone: boolean
}`

const marquee: ComponentDocConfig = {
  slug: 'marquee',
  title: 'Marquee',
  description: 'Scrolls its content in a continuous loop, such as a row of logos or testimonials.',
  component: Marquee,
  slot: badges,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put what scrolls in the default slot. Marquee renders it in several items to fill the track and scrolls them in a loop.',
      props: () => ({ class: width }),
    },
  ],
  examples: [
    {
      title: 'Orientation',
      description:
        'Scroll the content from bottom to top. A vertical marquee needs a height, given with a class.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: marqueeOrientations,
          default: 'vertical',
        },
      ],
      props: (state) => ({
        orientation: state.orientation!,
        class: state.orientation === 'vertical' ? 'h-48' : width,
      }),
    },
    {
      title: 'Reverse',
      description:
        'Scroll toward the end instead of the start: right in left-to-right pages, left in right-to-left ones, and down when vertical.',
      controls: [
        {
          key: 'reverse',
          label: 'Reverse',
          type: 'select',
          options: booleans,
          default: 'true',
        },
      ],
      props: (state) => ({ reverse: state.reverse === 'true', class: width }),
    },
    {
      title: 'Duration',
      description:
        'Set how many seconds one item takes to scroll past. A longer item at the same duration moves faster.',
      controls: [
        {
          key: 'duration',
          label: 'Duration',
          type: 'select',
          options: ['10', '20', '40'],
          default: String(marqueeDefaults.duration),
        },
      ],
      props: (state) => ({ duration: Number(state.duration), class: width }),
    },
    {
      title: 'Gap',
      description: 'Set the space inside each item and between items, as any CSS length.',
      controls: [
        {
          key: 'gap',
          label: 'Gap',
          type: 'select',
          options: ['0.5rem', '1rem', '2rem', '4rem'],
          default: '2rem',
        },
      ],
      props: (state) => ({ gap: state.gap!, class: width }),
    },
    {
      title: 'Repeat',
      description:
        'Set how many items render. Raise it when the content is short and leaves an empty space at the end of the track.',
      controls: [
        {
          key: 'repeat',
          label: 'Repeat',
          type: 'select',
          options: ['2', '4', '6'],
          default: '2',
        },
      ],
      props: (state) => ({ repeat: Number(state.repeat), class: width }),
    },
    {
      title: 'Fade',
      description: 'Fade the content out at both edges, over any background.',
      controls: [
        {
          key: 'fade',
          label: 'Fade',
          type: 'select',
          options: booleans,
          default: 'false',
        },
      ],
      props: (state) => ({ fade: state.fade === 'true', class: width }),
    },
    {
      title: 'Pause',
      description:
        'Pause the scroll with paused, for example from a pause button. pauseOnHover pauses it while the pointer is over it.',
      controls: [
        {
          key: 'paused',
          label: 'Paused',
          type: 'select',
          options: booleans,
          default: 'true',
        },
        {
          key: 'pauseOnHover',
          label: 'Pause on hover',
          type: 'select',
          options: booleans,
          default: String(marqueeDefaults.pauseOnHover),
        },
      ],
      props: (state) => ({
        paused: state.paused === 'true',
        pauseOnHover: state.pauseOnHover === 'true',
        class: width,
      }),
    },
    {
      title: 'Interactive content',
      description:
        'Links and buttons inside are reached once with Tab, and the scroll pauses while one of them has keyboard focus.',
      props: () => ({ class: width }),
      slot: links,
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Marquee renders native divs with no role. Attributes passed to Marquee reach the root. The first item is the real one; the others are copies that only fill the track.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['div', 'Root', 'Block element with no role that clips the scrolling content.'],
          [
            'aria-hidden="true"',
            'Items after the first',
            'Hides every item after the first from assistive technology, so the content is read once.',
          ],
          [
            'inert',
            'Items after the first',
            'Takes them out of the tab order and stops pointer events on them, so links and buttons are reached once.',
          ],
        ],
      },
    },
    {
      title: 'Moving content',
      description:
        'Content that moves on its own for more than five seconds needs a way to pause it (WCAG 2.2.2). The scroll pauses while an element inside has keyboard focus and, with pauseOnHover, under the pointer; for everyone else, put a button next to it that toggles paused. Keep essential information out of a marquee, since it is hard to read while it moves.',
    },
    {
      title: 'Reduced motion',
      description:
        'When the user prefers reduced motion, the content stops, only the first item stays and the root scrolls instead, so all of it can still be reached.',
    },
    {
      title: 'Naming',
      description:
        'When the marquee is a section of its own, such as a list of partners, pass role="region" and an aria-label. Give each element its own accessible name, such as alt text on logos.',
    },
  ],
  api: {
    props: [
      {
        name: 'orientation',
        type: 'MarqueeOrientation',
        typeLink: '#marquee-orientation',
        default: `'${marqueeDefaults.orientation}'`,
        description:
          'Direction of the scroll. A vertical marquee needs a height, given with a class.',
      },
      {
        name: 'reverse',
        type: 'boolean',
        default: String(marqueeDefaults.reverse),
        description:
          'Scrolls toward the end instead of the start. Right to left pages flip both directions.',
      },
      {
        name: 'paused',
        type: 'boolean',
        default: String(marqueeDefaults.paused),
        description: 'Stops the scroll where it is.',
      },
      {
        name: 'pauseOnHover',
        type: 'boolean',
        default: String(marqueeDefaults.pauseOnHover),
        description:
          'Pauses the scroll while the pointer is over it. It always pauses while an element inside has keyboard focus.',
      },
      {
        name: 'repeat',
        type: 'number',
        default: String(marqueeDefaults.repeat),
        description:
          'How many items render to fill the track, at least 2. Every item after the first is hidden from assistive technology and inert.',
      },
      {
        name: 'duration',
        type: 'number',
        default: String(marqueeDefaults.duration),
        description: 'Seconds one item takes to scroll past.',
      },
      {
        name: 'gap',
        type: 'string',
        default: `'${marqueeDefaults.gap}'`,
        description: 'CSS length inside each item and between items.',
      },
      {
        name: 'fade',
        type: 'boolean',
        default: String(marqueeDefaults.fade),
        description:
          'Fades the content out at both edges with a mask, over any background. Its size is --marquee-fade on the root.',
      },
      {
        name: 'ui',
        type: 'MarqueeUi',
        typeLink: '#marquee-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'What scrolls. It is rendered once in each item, repeat times.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'MarqueeOrientation',
        type: marqueeOrientations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'MarqueeUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: 'data-orientation, data-paused' },
          {
            name: 'item',
            type: '(state: MarqueeItemState) => HTMLAttributes',
            typeLink: '#marquee-item-state',
            kept: 'aria-hidden, inert, data-clone (after the first)',
          },
        ],
      },
      {
        name: 'MarqueeItemState',
        type: itemState,
        typePre: true,
      },
    ],
  },
}

export default marquee
