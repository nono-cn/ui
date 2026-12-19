import {
  type ComponentDocConfig,
  type ExampleSlotContent,
  type ExampleValue,
  withSource,
} from '@docs/config/component-docs'
import { exampleColors } from '@docs/config/colors'
import {
  Button,
  iconAttrsExclude,
  Stepper,
  stepperDefaults,
  stepperOrientations,
  stepperSizes,
  stepperStatuses,
} from '@nono/ui'

const booleans = ['false', 'true']
const width = 'w-full max-w-xl'

const checkout: ExampleValue = [
  { value: 'cart', label: 'Cart', description: 'Review items' },
  { value: 'shipping', label: 'Shipping', description: 'Where it goes' },
  { value: 'payment', label: 'Payment', description: 'How you pay' },
  { value: 'review', label: 'Review', description: 'Place the order' },
]

const withIcons: ExampleValue = [
  { value: 'account', label: 'Account', icon: 'user' },
  { value: 'workspace', label: 'Workspace', icon: 'folder' },
  { value: 'invite', label: 'Invite', icon: 'plus' },
]

const withDisabled: ExampleValue = [
  { value: 'details', label: 'Details' },
  { value: 'billing', label: 'Billing', disabled: true },
  { value: 'done', label: 'Done' },
]

const withCompleted: ExampleValue = [
  { value: 'account', label: 'Account', description: 'Your name and email' },
  { value: 'workspace', label: 'Workspace', description: 'Already set up', completed: true },
  { value: 'invite', label: 'Invite', description: 'Bring your team' },
  { value: 'billing', label: 'Billing', description: 'Pick a plan' },
]

const panelRow = withSource("() => ({ class: 'flex gap-2' })", () => ({ class: 'flex gap-2' }))

function navigation(
  label: string,
  action: 'previous' | 'next',
  variant?: string,
): ExampleSlotContent {
  return {
    slot: 'panel',
    name: 'Button',
    component: Button,
    props: variant ? { label, variant } : { label },
    slotProps: [action],
    listeners: [
      {
        event: 'click',
        source: `${action}()`,
        handler: (slot) => (slot[action] as () => boolean)(),
      },
    ],
  }
}

const itemContextSlot = { type: 'StepperItemContext', typeLink: '#stepper-item-context' }

const stepper: ComponentDocConfig = {
  slug: 'stepper',
  title: 'Stepper',
  description:
    'Walks people through an ordered flow, like a checkout or a setup, one step at a time.',
  component: Stepper,
  snapshots: { cases: 'flex flex-col gap-8', preview: 'w-xl' },
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the steps as items, each with a unique value and a label. Bind the current step with v-model, or set defaultValue to leave it uncontrolled. Without either, the first enabled step is current. Steps before it are complete and show a check. The panel slot renders the panel of the current step. Name the stepper with aria-label.',
      props: () => ({
        items: checkout,
        defaultValue: 'shipping',
        class: width,
        'aria-label': 'Checkout',
      }),
    },
  ],
  examples: [
    {
      title: 'Linear',
      description:
        'With linear, the default, a step can go back to any earlier step but forward only to the next one, so nobody skips a step. Set it to false to let people jump to any step.',
      controls: [
        { key: 'linear', label: 'Linear', type: 'select', options: booleans, default: 'true' },
      ],
      props: (state) => ({
        items: checkout,
        linear: state.linear === 'true',
        class: width,
        'aria-label': 'Checkout',
      }),
    },
    {
      title: 'Completed',
      description:
        'Mark an item completed to show it as complete while it is still ahead, like a step done in an earlier visit. With linear, people can jump past it to the step that follows.',
      props: () => ({ items: withCompleted, class: width, 'aria-label': 'Setup' }),
    },
    {
      title: 'Navigation buttons',
      description:
        'previousButton and nextButton add Back and Next buttons under the panel. They move to the previous or next enabled step, are disabled at the ends, and take Button props to change their label, variant or icons. Their labels come from the locale.',
      props: () => ({
        items: checkout,
        previousButton: true,
        nextButton: true,
        class: width,
        'aria-label': 'Checkout',
      }),
      slot: [{ slot: 'panel', text: 'Panel of the current step.' }],
    },
    {
      title: 'Custom navigation',
      description:
        'The panel slot receives next and previous, which move to the next or previous enabled step, and hasNext and hasPrevious. Use them for buttons of your own. From outside, call next and previous through a template ref.',
      props: () => ({
        items: checkout,
        class: width,
        'aria-label': 'Checkout',
        ui: { panel: panelRow },
      }),
      slot: [navigation('Back', 'previous', 'outline'), navigation('Next', 'next')],
    },
    {
      title: 'Orientation',
      description:
        'vertical stacks the steps in a column beside the panel and its buttons. Up and Down move between steps instead of Left and Right.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: stepperOrientations,
          default: 'vertical',
        },
      ],
      props: (state) => ({
        items: checkout,
        orientation: state.orientation!,
        previousButton: true,
        nextButton: true,
        class: width,
        'aria-label': 'Checkout',
      }),
      slot: [{ slot: 'panel', text: 'Panel of the current step.' }],
    },
    {
      title: 'Size and color',
      description:
        'size sets the indicator and the text. The color is a palette token or a custom one for the indicators, the line between complete steps and the focus ring.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: stepperSizes,
          default: stepperDefaults.size,
        },
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: exampleColors,
          default: stepperDefaults.color,
        },
      ],
      props: (state) => ({
        items: checkout,
        defaultValue: 'payment',
        size: state.size!,
        color: state.color!,
        class: width,
        'aria-label': 'Checkout',
      }),
    },
    {
      title: 'Icons',
      description:
        'Give items an icon to show it in the indicator in place of the number, also once the step is complete.',
      props: () => ({ items: withIcons, class: width, 'aria-label': 'Setup' }),
    },
    {
      title: 'Disabled',
      description:
        'A disabled step is never current: next and previous skip it, and with linear the step after it becomes the next one. It stays reachable with the arrow keys.',
      props: () => ({ items: withDisabled, class: width, 'aria-label': 'Project' }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Stepper renders a group around an ordered list of buttons, the pattern ui-sdk recommends for a stepper; not tabs or radios. Attributes passed to Stepper reach the root.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['role="group"', 'Root', 'Named with the aria-label passed to Stepper.'],
          ['role="list", role="listitem"', 'List, item', 'The steps, in order.'],
          ['aria-current="step"', 'Trigger', 'The current step.'],
          [
            'aria-disabled="true"',
            'Trigger',
            'A disabled step, or with linear a step out of reach. It keeps focus.',
          ],
          [
            'aria-labelledby, aria-describedby',
            'Trigger',
            'The label of the step names it, and its description describes it.',
          ],
          ['aria-hidden="true"', 'Separator', 'The line between steps is decoration.'],
          ['role="group"', 'Panel', 'Labelled by the label of its step with aria-labelledby.'],
          [
            'aria-disabled="true"',
            'Previous and next buttons',
            'There is no enabled step to move to. They keep focus.',
          ],
        ],
      },
    },
    {
      title: 'Keyboard',
      description:
        'The steps are one tab stop, on the current step. Arrow keys only move focus, and wrap at the ends unless loop is false; Enter or Space goes to the focused step.',
      table: {
        columns: ['Key', 'Action'],
        rows: [
          ['Tab', 'Focuses the current step.'],
          [
            'ArrowRight / ArrowLeft',
            'Horizontal: focuses the next or previous step, swapped in right-to-left text.',
          ],
          ['ArrowDown / ArrowUp', 'Vertical: focuses the next or previous step.'],
          ['Home / End', 'Focuses the first or last step.'],
          ['Enter / Space', 'Goes to the focused step, when it can be reached.'],
        ],
      },
    },
    {
      title: 'Labelling',
      description:
        'Each step is named by its label and described by its description; a step without a label is named by its number. Name the stepper with an aria-label. Nothing is announced when the step changes: move focus to the heading or the first field of the new panel.',
    },
  ],
  api: {
    props: [
      {
        name: 'items',
        type: 'StepperItem[]',
        typeLink: '#stepper-item',
        default: '[]',
        description: 'The steps, in order, and their panels. Each needs a unique value.',
      },
      {
        name: 'modelValue',
        type: 'string | null',
        description: 'Value of the current step, for v-model. null makes the first step current.',
      },
      {
        name: 'defaultValue',
        type: 'string | null',
        description: 'Step current at first when uncontrolled. Defaults to the first enabled step.',
      },
      {
        name: 'orientation',
        type: 'StepperOrientation',
        typeLink: '#stepper-orientation',
        default: `'${stepperDefaults.orientation}'`,
        description:
          'Lays the steps out in a row above the panel or a column beside it, and picks the arrow keys.',
      },
      {
        name: 'linear',
        type: 'boolean',
        default: String(stepperDefaults.linear),
        description:
          'Lets steps go back to any earlier step but forward only to the next one, or past steps marked completed. Set it to false to reach any step.',
      },
      {
        name: 'loop',
        type: 'boolean',
        default: 'true',
        description: 'Whether the arrow keys wrap from the last step to the first.',
      },
      {
        name: 'keepMounted',
        type: 'boolean',
        default: String(stepperDefaults.keepMounted),
        description:
          'Keeps the panels of other steps in the page, hidden, so a form keeps what was typed in them.',
      },
      {
        name: 'previousButton',
        type: 'boolean | ButtonProps',
        typeLink: '/components/button#props',
        default: 'false',
        description:
          'Adds a Back button under the panel that goes to the previous enabled step. Pass Button props to change it.',
      },
      {
        name: 'nextButton',
        type: 'boolean | ButtonProps',
        typeLink: '/components/button#props',
        default: 'false',
        description:
          'Adds a Next button under the panel that goes to the next enabled step. Pass Button props to change it.',
      },
      {
        name: 'color',
        type: 'string',
        default: `'${stepperDefaults.color}'`,
        description:
          'A palette token such as primary or error, or your own token (custom reads --custom, and --custom-foreground and --custom-text, for text and borders, when set; otherwise they derive from --custom), for the indicators, the line and the focus ring.',
      },
      {
        name: 'size',
        type: 'StepperSize',
        typeLink: '#stepper-size',
        default: `'${stepperDefaults.size}'`,
        description: 'Size of the indicators and the text.',
      },
      {
        name: 'ui',
        type: 'StepperUi',
        typeLink: '#stepper-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'update:modelValue',
        type: '(value: string | null) => void',
        description: 'Runs when another step becomes current. Not when the change is canceled.',
      },
      {
        name: 'valueChange',
        type: '(value: string | null, details: StepperValueChangeDetails) => void',
        description:
          'Runs before a change. details.reason says why, and details.cancel() stops it, like when the current step is not valid yet.',
      },
    ],
    slots: [
      {
        name: 'indicator',
        ...itemContextSlot,
        description: 'Content of the indicator of each step; replaces the number, icon and check.',
      },
      { name: 'label', ...itemContextSlot, description: 'Replaces item.label.' },
      { name: 'description', ...itemContextSlot, description: 'Replaces item.description.' },
      {
        name: 'panel',
        ...itemContextSlot,
        description:
          'Content of the panel of the current step. Without it, no panel is rendered, only the steps.',
      },
    ],
    expose: [
      { name: 'getValue', type: '() => string | null', description: 'Value of the current step.' },
      {
        name: 'setValue',
        type: '(value: string, options?: { reason?, event? }) => boolean',
        description:
          'Goes to a step, under the same rules as a press: never to a disabled step, and with linear never to a step out of reach. Returns false when it does not move.',
      },
      {
        name: 'next',
        type: '(options?: { reason?, event? }) => boolean',
        description: 'Goes to the next enabled step. Returns false when there is none.',
      },
      {
        name: 'previous',
        type: '(options?: { reason?, event? }) => boolean',
        description: 'Goes to the previous enabled step. Returns false when there is none.',
      },
      {
        name: 'hasNext',
        type: '() => boolean',
        description: 'Whether there is an enabled step after the current one.',
      },
      {
        name: 'hasPrevious',
        type: '() => boolean',
        description: 'Whether there is an enabled step before the current one.',
      },
      { name: 'focus', type: '() => void', description: 'Moves focus to the current step.' },
    ],
    types: [
      {
        name: 'StepperItem',
        type: 'interface',
        fields: [
          {
            name: 'value',
            type: 'string',
            required: true,
            description: 'Identifies the step and pairs it with its panel.',
          },
          { name: 'label', type: 'string', description: 'Name of the step.' },
          { name: 'description', type: 'string', description: 'Text under the label.' },
          {
            name: 'icon',
            type: 'IconName',
            description: 'Icon in the indicator, in place of the number and the check.',
          },
          {
            name: 'disabled',
            type: 'boolean',
            description: 'Keeps the step focusable but stops it from becoming current.',
          },
          {
            name: 'completed',
            type: 'boolean',
            description:
              'Shows a step after the current one as complete, and with linear lets people jump past it.',
          },
        ],
      },
      {
        name: 'StepperItemContext',
        type: 'interface',
        fields: [
          {
            name: 'item',
            type: 'StepperItem',
            typeLink: '#stepper-item',
            description: 'The step, as passed in items.',
          },
          { name: 'index', type: 'number', description: 'Position of the step in items.' },
          {
            name: 'status',
            type: 'StepperStatus',
            typeLink: '#stepper-status',
            description:
              'complete before the current step or when marked completed, current, and upcoming after it.',
          },
          { name: 'disabled', type: 'boolean', description: 'Whether the step is disabled.' },
          { name: 'next', type: '() => boolean', description: 'Goes to the next enabled step.' },
          {
            name: 'previous',
            type: '() => boolean',
            description: 'Goes to the previous enabled step.',
          },
          {
            name: 'hasNext',
            type: 'boolean',
            description: 'Whether there is an enabled step after the current one.',
          },
          {
            name: 'hasPrevious',
            type: 'boolean',
            description: 'Whether there is an enabled step before the current one.',
          },
        ],
      },
      {
        name: 'StepperStatus',
        type: stepperStatuses.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'StepperOrientation',
        type: stepperOrientations.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'StepperSize',
        type: stepperSizes.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'StepperValueChangeReason',
        type: "'item-press' | 'next-press' | 'previous-press' | 'item-removed' | 'imperative'",
      },
      {
        name: 'StepperValueChangeDetails',
        type: 'ChangeDetails<StepperValueChangeReason>',
        typeLink: '#stepper-value-change-reason',
      },
      {
        name: 'StepperUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: 'role' },
          { name: 'list', type: '() => HTMLAttributes', kept: 'role' },
          {
            name: 'item',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: 'role',
          },
          {
            name: 'trigger',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: '—',
          },
          {
            name: 'indicator',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: '—',
          },
          {
            name: 'icon',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: iconAttrsExclude.join(', '),
          },
          {
            name: 'label',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: 'id',
          },
          {
            name: 'description',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: 'id',
          },
          {
            name: 'separator',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: '—',
          },
          {
            name: 'panel',
            type: '(state: StepperItemContext) => HTMLAttributes',
            typeLink: '#stepper-item-context',
            kept: 'role',
          },
          { name: 'footer', type: '() => HTMLAttributes', kept: '—' },
        ],
      },
    ],
  },
}

export default stepper
