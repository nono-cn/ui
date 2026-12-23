import {
  type ComponentDocConfig,
  type ExampleProps,
  type ExampleState,
} from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import {
  Bubble,
  bubbleAligns,
  bubbleDefaults,
  bubbleReactionsAligns,
  bubbleReactionsAttrsExclude,
  bubbleReactionsSides,
  bubbleRootAttrsExclude,
  bubbleVariantNames,
  Button,
  Link,
} from '@nono/ui'

const elements = ['div', 'blockquote', 'a', 'button']
const states = ['enabled', 'disabled', 'aria-disabled']

function element(state: ExampleState): ExampleProps {
  if (state.as === 'a') return { as: 'a', href: '#' }
  if (state.as === 'button') return { as: 'button', type: 'button' }
  return { as: state.as! }
}

const bubble: ComponentDocConfig = {
  slug: 'bubble',
  title: 'Bubble',
  description: 'Shows the body of a chat message, with optional reactions on its edge.',
  component: Bubble,
  snapshots: { preview: 'w-64' },
  usage: [
    {
      title: 'Basic usage',
      description: 'Pass the message with the text prop.',
      props: () => ({ text: 'The build is green, we can merge.' }),
    },
  ],
  examples: [
    {
      title: 'Variant',
      description:
        'Choose how much visual weight the bubble has. Plain drops the frame, for long answers or rich content.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: bubbleVariantNames,
          default: 'solid',
        },
      ],
      props: (state) => ({
        text: 'I moved the review to Thursday at 10:00.',
        variant: state.variant!,
      }),
    },
    {
      title: 'Color',
      description:
        'Use a theme token or your own. A color per side tells the two people apart, and error suits a message that was not sent.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: 'neutral',
        },
      ],
      props: (state) => ({ text: 'Thanks, I will take a look.', color: state.color! }),
    },
    {
      title: 'Align',
      description: 'Put received messages at the start of the row and sent ones at the end.',
      controls: [
        {
          key: 'align',
          label: 'Align',
          type: 'select',
          options: bubbleAligns,
          default: 'end',
        },
      ],
      props: (state) => ({ text: 'On my way!', align: state.align! }),
    },
    {
      title: 'Rich content',
      description: 'The default slot replaces the text with any content, such as a link.',
      props: () => ({ color: 'neutral' }),
      slot: [
        { text: 'The invoice is ready. ' },
        { name: 'Link', component: Link, props: { href: '#', label: 'Download it' } },
      ],
    },
    {
      title: 'Reactions',
      description:
        'The reactions slot sits over the top or bottom edge, and the bubble leaves room for it. Name static emoji as one image through ui.reactions.',
      controls: [
        {
          key: 'reactionsSide',
          label: 'Side',
          type: 'select',
          options: bubbleReactionsSides,
          default: bubbleDefaults.reactionsSide,
        },
        {
          key: 'reactionsAlign',
          label: 'Align',
          type: 'select',
          options: bubbleReactionsAligns,
          default: bubbleDefaults.reactionsAlign,
        },
      ],
      props: (state) => ({
        text: 'We reached a thousand users today.',
        reactionsSide: state.reactionsSide!,
        reactionsAlign: state.reactionsAlign!,
        ui: { reactions: () => ({ role: 'img', 'aria-label': 'Reactions: party, heart' }) },
      }),
      slot: { slot: 'reactions', text: '🎉 ❤️' },
    },
    {
      title: 'Reaction button',
      description: 'With a button in the reactions slot, the reactions drop their padding.',
      props: () => ({ text: 'This message was not sent.', color: 'error' }),
      slot: {
        slot: 'reactions',
        name: 'Button',
        component: Button,
        props: {
          label: 'Send again',
          size: 'xs',
          variant: 'plain',
          color: 'error',
          class: 'rounded-full',
        },
      },
    },
    {
      title: 'Element',
      description:
        'Render the content as another element with as. Attributes such as href or type reach it, and a link or a button gets hover, press and focus styles.',
      controls: [{ key: 'as', label: 'As', type: 'select', options: elements, default: 'a' }],
      props: (state) => ({ text: 'See the release notes', ...element(state) }),
    },
    {
      title: 'Suggested reply',
      description:
        'A button that sends a reply. Both disabled and aria-disabled fade it, but aria-disabled keeps it focusable and does not stop the click, so ignore it in the listener.',
      controls: [
        { key: 'state', label: 'State', type: 'select', options: states, default: 'enabled' },
      ],
      props: (state) => ({
        text: 'Yes, that works for me',
        as: 'button',
        type: 'button',
        variant: 'outline',
        align: 'end',
        ...(state.state === 'disabled' && { disabled: true }),
        ...(state.state === 'aria-disabled' && { 'aria-disabled': 'true' }),
      }),
      handlers: [
        {
          event: 'click',
          name: 'reply',
          source: `const reply = (event: MouseEvent) => {
  const button = event.currentTarget as HTMLButtonElement
  if (button.ariaDisabled !== 'true') console.log('Replied')
}`,
          handler: (event: MouseEvent) => {
            const button = event.currentTarget as HTMLButtonElement
            if (button.ariaDisabled !== 'true') console.log('Replied')
          },
        },
      ],
    },
    {
      title: 'Customize nodes',
      description: 'Pass attributes to each node with ui.',
      props: () => ({
        text: 'Lunch at one?',
        ui: {
          root: () => ({ class: 'max-w-xs' }),
          content: () => ({ class: 'rounded-es-none' }),
        },
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Bubble renders native divs with no role, so the message is read as part of the conversation. With as, the content is the element you give, with its own role. Attributes passed to Bubble reach the content; use ui.root for the root, such as a margin or a max width.',
    },
    {
      title: 'Reactions',
      description:
        'Static emoji are read one by one. Pass role="img" and an aria-label such as "Reactions: thumbs up, fire" with ui.reactions to read them as one. For interactive reactions use real buttons, and give icon-only ones an aria-label.',
    },
    {
      title: 'Keyboard',
      description:
        'The bubble does not take focus. A control in the default slot or in its reactions does, with its own keys. A button or a link given with as takes focus and shows a focus ring around the bubble. Do not put other controls inside it: use the reactions slot for them.',
    },
    {
      title: 'Meaning',
      description:
        'Do not rely on color or alignment alone to tell who wrote a message or that it failed: say it with text, an avatar or an icon nearby.',
    },
  ],
  api: {
    props: [
      {
        name: 'text',
        type: 'string',
        description: 'The message. The default slot replaces it.',
      },
      {
        name: 'variant',
        type: 'BubbleVariant',
        typeLink: '#bubble-variant',
        default: `'${bubbleDefaults.variant}'`,
        description: 'Visual weight of the bubble. plain has no frame.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${bubbleDefaults.color}'`,
        description:
          'Theme token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom).',
      },
      {
        name: 'align',
        type: 'BubbleAlign',
        typeLink: '#bubble-align',
        default: `'${bubbleDefaults.align}'`,
        description: 'Side of the row the bubble sits on.',
      },
      {
        name: 'reactionsSide',
        type: 'BubbleReactionsSide',
        typeLink: '#bubble-reactions-side',
        default: `'${bubbleDefaults.reactionsSide}'`,
        description: 'Edge of the bubble the reactions sit on.',
      },
      {
        name: 'reactionsAlign',
        type: 'BubbleReactionsAlign',
        typeLink: '#bubble-reactions-align',
        default: `'${bubbleDefaults.reactionsAlign}'`,
        description: 'End of that edge the reactions sit at.',
      },
      {
        name: 'as',
        type: 'string | Component',
        default: `'${bubbleDefaults.as}'`,
        description:
          'Element or component of the content, such as blockquote, a or button. It receives the attributes and listeners passed to Bubble.',
      },
      {
        name: 'ui',
        type: 'BubbleUi',
        typeLink: '#bubble-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [],
    slots: [
      {
        name: 'default',
        type: '-',
        description: 'Content of the message inside the bubble; overrides the text.',
      },
      {
        name: 'reactions',
        type: '-',
        description: 'Content on the edge of the bubble, such as emoji or a control.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'BubbleVariant',
        type: bubbleVariantNames.map((variant) => `'${variant}'`).join(' | '),
      },
      {
        name: 'BubbleAlign',
        type: bubbleAligns.map((align) => `'${align}'`).join(' | '),
      },
      {
        name: 'BubbleReactionsSide',
        type: bubbleReactionsSides.map((side) => `'${side}'`).join(' | '),
      },
      {
        name: 'BubbleReactionsAlign',
        type: bubbleReactionsAligns.map((align) => `'${align}'`).join(' | '),
      },
      {
        name: 'BubbleUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: bubbleRootAttrsExclude.join(', ') },
          { name: 'content', type: '() => HTMLAttributes', kept: '—' },
          {
            name: 'reactions',
            type: '() => HTMLAttributes',
            kept: bubbleReactionsAttrsExclude.join(', '),
          },
        ],
      },
    ],
  },
}

export default bubble
