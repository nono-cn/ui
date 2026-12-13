import { type ComponentDocConfig } from '@docs/config/component-docs'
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

const text = 'Can you send me the report before Friday?'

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
      props: () => ({ text }),
    },
    {
      title: 'Any content',
      description:
        'Put anything in the default slot, such as formatted text or a link. It renders inside the bubble and keeps its own look.',
      props: () => ({ variant: 'soft', color: 'neutral' }),
      slot: [
        { text: 'The report is ready. ' },
        {
          name: 'Link',
          component: Link,
          props: { href: '#bubble', label: 'Open it' },
        },
      ],
    },
    {
      title: 'Button or link',
      description:
        'Set as to make the whole bubble a button, such as a suggested reply, or a link. It receives the attributes and listeners passed to Bubble, and takes hover, press and focus styles from the variant.',
      props: () => ({
        text: 'Yes, schedule it',
        as: 'button',
        type: 'button',
        variant: 'outline',
        align: 'end',
      }),
      handlers: [
        {
          event: 'click',
          name: 'reply',
          source: "const reply = () => console.log('Replied')",
          handler: () => console.log('Replied'),
        },
      ],
    },
  ],
  examples: [
    {
      title: 'Variant',
      description:
        'Choose how much visual weight the bubble has. Plain drops the frame and spans the full row, for assistant replies or rich content.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: bubbleVariantNames,
          default: bubbleDefaults.variant,
        },
      ],
      props: (state) => ({ text, variant: state.variant! }),
    },
    {
      title: 'Color',
      description:
        'Choose a palette token or a custom one. neutral with soft reads as the other side of the conversation, error as a failed message.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: bubbleDefaults.color,
        },
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: bubbleVariantNames,
          default: bubbleDefaults.variant,
        },
      ],
      props: (state) => ({
        text,
        color: state.color!,
        variant: state.variant!,
      }),
    },
    {
      title: 'Align',
      description:
        'Put the bubble at the start or the end of the row. It pushes itself with an auto margin, so it aligns in block, flex and grid parents.',
      controls: [
        {
          key: 'align',
          label: 'Align',
          type: 'select',
          options: bubbleAligns,
          default: 'end',
        },
      ],
      props: (state) => ({ text, align: state.align! }),
    },
    {
      title: 'As',
      description:
        'Render the content of the bubble as another element, such as blockquote for a quoted message. Attributes and listeners passed to Bubble reach it, so a button takes type, disabled and @click, and a link takes href.',
      controls: [
        {
          key: 'as',
          label: 'As',
          type: 'select',
          options: ['div', 'p', 'blockquote', 'button'],
          default: 'blockquote',
        },
      ],
      props: (state) => ({
        text,
        as: state.as!,
        ...(state.as === 'button' && { type: 'button' }),
      }),
    },
    {
      title: 'Reactions',
      description:
        'Pin reactions to the top or bottom edge of the bubble. The bubble keeps room for them, so they do not cover the next message. Give static emoji role="img" and a label through ui.reactions.',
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
        text,
        variant: 'soft',
        color: 'neutral',
        reactionsSide: state.reactionsSide!,
        reactionsAlign: state.reactionsAlign!,
        ui: { reactions: () => ({ role: 'img', 'aria-label': 'Reactions: thumbs up, fire' }) },
      }),
      slot: { slot: 'reactions', text: '👍 🔥' },
    },
    {
      title: 'Reaction action',
      description:
        'Put one control in the reactions slot, such as a Button. The reactions drop their padding around it.',
      props: () => ({ color: 'error', variant: 'soft' }),
      slot: [
        { text: 'The deploy failed on step 3.' },
        {
          slot: 'reactions',
          name: 'Button',
          component: Button,
          props: {
            label: 'Retry',
            size: 'xs',
            variant: 'plain',
            color: 'error',
            class: 'rounded-full',
          },
        },
      ],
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
        description: 'Visual weight of the bubble. plain has no frame and spans the full row.',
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
