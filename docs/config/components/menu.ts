import type {
  ComponentDocConfig,
  ExampleSlotContent,
  ExampleValue,
} from '@docs/config/component-docs'
import { withSource } from '@docs/config/component-docs'
import {
  Button,
  Menu,
  menuAligns,
  menuDefaults,
  menuSides,
  menuSizes,
  themeColors,
  themeRadii,
} from '@nono/ui'

const trigger: ExampleSlotContent = {
  name: 'Button',
  component: Button,
  props: { label: 'Options', variant: 'outline', trailingIcon: 'chevronDown' },
}

function union(values: readonly string[]) {
  return values.map((value) => `'${value}'`).join(' | ')
}

const itemContext = { state: 'MenuItemContext', stateLink: '#menu-item-context' }

const itemContextSlot = { type: 'MenuItemContext', typeLink: '#menu-item-context' }

const contentState = `{
  open: boolean
  nested: boolean
}`

const triggerState = `{
  open: boolean
  disabled: boolean
  shortcut: string
}`

const account: ExampleValue = [
  [
    { type: 'label', label: 'My account' },
    { value: 'profile', label: 'Profile', icon: 'user', shortcut: 'mod+p' },
    { value: 'files', label: 'Files', icon: 'folder', shortcut: 'mod+o' },
    { value: 'save', label: 'Save', icon: 'save', shortcut: 'mod+s' },
  ],
  [
    { value: 'upload', label: 'Upload', icon: 'upload' },
    { value: 'refresh', label: 'Refresh', icon: 'refresh', disabled: true },
  ],
  [{ value: 'delete', label: 'Delete', icon: 'trash2', color: 'error', shortcut: 'mod+backspace' }],
]

function withColor(color: string): ExampleValue {
  return [
    [
      { value: 'star', label: 'Add to favorites', icon: 'star', color },
      { value: 'share', label: 'Share', icon: 'heart' },
    ],
    [{ value: 'delete', label: 'Delete', icon: 'trash2', color: 'error' }],
  ]
}

const view: ExampleValue = [
  [
    { type: 'label', label: 'Appearance' },
    { type: 'checkbox', value: 'toolbar', label: 'Show toolbar', defaultChecked: true },
    { type: 'checkbox', value: 'statusBar', label: 'Show status bar' },
  ],
  [
    {
      type: 'radio-group',
      name: 'density',
      label: 'Density',
      defaultValue: 'comfortable',
      items: [
        { value: 'compact', label: 'Compact' },
        { value: 'comfortable', label: 'Comfortable' },
        { value: 'spacious', label: 'Spacious' },
      ],
    },
  ],
]

const nested: ExampleValue = [
  [
    { value: 'new', label: 'New file', icon: 'plus', shortcut: 'mod+n' },
    {
      label: 'Share',
      icon: 'upload',
      children: [
        [
          { value: 'email', label: 'Email' },
          { value: 'link', label: 'Copy link' },
        ],
        [
          {
            label: 'More',
            children: [
              { value: 'print', label: 'Print' },
              { value: 'export', label: 'Export as PDF' },
            ],
          },
        ],
      ],
    },
  ],
  [{ value: 'delete', label: 'Delete', icon: 'trash2', color: 'error' }],
]

const described: ExampleValue = [
  { value: 'public', label: 'Public', icon: 'eye', description: 'Anyone can see this file' },
  { value: 'private', label: 'Private', icon: 'lock', description: 'Only you can see it' },
]

const links: ExampleValue = [
  { label: 'Documentation', icon: 'fileText', href: 'https://ui-sdk.dev', target: '_blank' },
  { label: 'Nuxt UI', icon: 'search', href: 'https://ui.nuxt.com', target: '_blank' },
]

const pending: ExampleValue = [
  {
    value: 'sync',
    label: 'Sync now',
    icon: 'refresh',
    onSelect: withSource(
      '() => new Promise((resolve) => setTimeout(resolve, 2000))',
      () => new Promise((resolve) => setTimeout(resolve, 2000)),
    ),
  },
  { value: 'settings', label: 'Settings', icon: 'user' },
]

const keepOpen: ExampleValue = [
  { value: 'zoomIn', label: 'Zoom in', icon: 'plus', closeOnSelect: false },
  { value: 'zoomOut', label: 'Zoom out', icon: 'minus', closeOnSelect: false },
]

const logAction = {
  event: 'action',
  name: 'run',
  source: "const run = (value) => console.log('Ran', value)",
  handler: (value: string) => console.log('Ran', value),
}

const menu: ComponentDocConfig = {
  slug: 'menu',
  title: 'Menu',
  description: 'A list of actions and options that opens from a button.',
  component: Menu,
  slot: trigger,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Put the trigger in the default slot and pass the entries as items. Each inner array is a group, with a separator between groups. A plain item runs on press and closes the menu; @action receives its value.',
      props: () => ({ items: account }),
      handlers: [logAction],
    },
  ],
  examples: [
    {
      title: 'Checkbox and radio items',
      description:
        'A checkbox item toggles and a radio group picks one value. Both stay open on press. Leave them uncontrolled with defaultChecked and defaultValue, or control them with checked and onUpdateChecked, value and onUpdateValue.',
      controls: [],
      props: () => ({ items: view }),
    },
    {
      title: 'Submenus',
      description:
        'Give an item children to open them in a submenu, on hover, ArrowRight or press. Children take the same shape as items, groups included.',
      controls: [],
      props: () => ({ items: nested }),
    },
    {
      title: 'Color',
      description:
        'color paints an item with a palette token or a hexadecimal color, for its text, icon and highlight. Items without color stay neutral.',
      controls: [
        {
          key: 'color',
          label: 'Color',
          type: 'select',
          options: themeColors,
          default: 'primary',
        },
      ],
      props: (state) => ({ items: withColor(state.color!) }),
    },
    {
      title: 'Size and radius',
      description:
        'size sets the padding, text, icons and shortcuts of every item; radius rounds the panel and the highlight. The trigger keeps its own size.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: menuSizes,
          default: menuDefaults.size,
        },
        {
          key: 'radius',
          label: 'Radius',
          type: 'select',
          options: themeRadii,
          default: menuDefaults.radius,
        },
      ],
      props: (state) => ({ items: account, size: state.size!, radius: state.radius! }),
    },
    {
      title: 'Position',
      description:
        'Choose the side and the alignment. The panel flips and shifts to stay on screen.',
      controls: [
        {
          key: 'side',
          label: 'Side',
          type: 'select',
          options: menuSides,
          default: menuDefaults.side,
        },
        {
          key: 'align',
          label: 'Align',
          type: 'select',
          options: menuAligns,
          default: menuDefaults.align,
        },
      ],
      props: (state) => ({ items: account, side: state.side!, align: state.align! }),
    },
    {
      title: 'Descriptions',
      description: 'description adds a muted line under the label.',
      controls: [],
      props: () => ({ items: described }),
    },
    {
      title: 'Links',
      description:
        'An item with href, or to with Vue Router, renders as a link. Enter follows it like a click, and target opens it elsewhere.',
      controls: [],
      props: () => ({ items: links }),
    },
    {
      title: 'Pending actions',
      description:
        'Return a Promise from onSelect, or from @action, to keep the menu open and the item pending until it settles. A rejection keeps it open.',
      controls: [],
      props: () => ({ items: pending }),
    },
    {
      title: 'Keep open',
      description: 'closeOnSelect false runs a plain item without closing the menu.',
      controls: [],
      props: () => ({ items: keepOpen }),
      handlers: [logAction],
    },
    {
      title: 'Shortcut',
      description:
        'shortcut opens and closes the menu from the keyboard, formatted for the platform. Item shortcuts are hints: bind their keys yourself with useShortcut.',
      controls: [],
      props: () => ({ items: account, shortcut: 'mod+j' }),
    },
    {
      title: 'Modal',
      description:
        'pointer, the default, consumes outside presses that close it. true also traps focus, locks scrolling and makes the page inert. false lets outside presses reach their targets.',
      controls: [
        {
          key: 'modal',
          label: 'Modal',
          type: 'select',
          options: ['pointer', 'true', 'false'],
          default: 'pointer',
        },
      ],
      props: (state) => ({
        items: account,
        modal: state.modal === 'pointer' ? 'pointer' : state.modal === 'true',
      }),
    },
    {
      title: 'Disabled',
      description:
        'A disabled item stays reachable with the arrow keys but never runs. disabled on the menu stops the trigger from opening it.',
      controls: [
        {
          key: 'disabled',
          label: 'Disabled',
          type: 'select',
          options: ['false', 'true'],
          default: 'false',
        },
      ],
      props: (state) => ({ items: account, disabled: state.disabled === 'true' }),
    },
  ],
  accessibility: [
    {
      title: 'Menu button',
      description:
        'Menu renders the ui-sdk menu and follows the WAI-ARIA menu button pattern. The trigger gets aria-haspopup and aria-expanded, and the panel is a menu labelled by it.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['role="menu"', 'Content', 'Labelled by the trigger with aria-labelledby.'],
          ['role="menuitem"', 'Item', 'Plain items and submenu triggers.'],
          ['role="menuitemcheckbox"', 'Item', 'Checkbox items, with aria-checked.'],
          ['role="menuitemradio"', 'Item', 'Radio items, with aria-checked.'],
          ['role="group"', 'Group', 'Named by its label with aria-labelledby.'],
          ['aria-keyshortcuts', 'Item', 'Set from the item shortcut.'],
          ['aria-busy', 'Item', 'Set while its action is pending.'],
        ],
      },
    },
    {
      title: 'Keyboard',
      description:
        'Enter, Space or ArrowDown on the trigger opens it on the first item, ArrowUp on the last. Arrow keys move between items and wrap unless loop is false, Home and End jump to the ends, and typing jumps to the next item that starts with it. ArrowRight opens a submenu and ArrowLeft closes it. Escape closes and returns focus to the trigger.',
    },
    {
      title: 'Labelling',
      description:
        'The text of each item names it and drives typeahead. Icons, shortcuts and indicators are hidden from screen readers. A trigger with only an icon needs an aria-label.',
    },
  ],
  api: {
    props: [
      {
        name: 'items',
        type: 'MenuItem[] | MenuItem[][]',
        typeLink: '#menu-item',
        default: '[]',
        description: 'The entries. An array of arrays groups them, with a separator in between.',
      },
      { name: 'open', type: 'boolean', description: 'Whether it is open, for v-model:open.' },
      {
        name: 'defaultOpen',
        type: 'boolean',
        default: 'false',
        description: 'Whether it starts open when uncontrolled.',
      },
      {
        name: 'modal',
        type: "boolean | 'pointer'",
        default: `'${menuDefaults.modal}'`,
        description:
          'pointer consumes outside presses that close it. true also traps focus, locks scrolling and makes the page inert. false lets outside presses through.',
      },
      {
        name: 'dismissible',
        type: 'boolean',
        default: 'true',
        description:
          'Whether Escape, an outside press or focus leaving close it. The trigger, items and exposed methods always can.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Stops the trigger from opening it.',
      },
      {
        name: 'shortcut',
        type: 'string',
        description:
          'Keyboard shortcut that opens and closes it, like mod+j. Sets aria-keyshortcuts on the trigger.',
      },
      {
        name: 'loop',
        type: 'boolean',
        default: 'true',
        description: 'Whether the arrow keys wrap from the last item to the first.',
      },
      {
        name: 'delay',
        type: 'number',
        default: '100',
        description: 'Milliseconds the pointer rests on a submenu item before it opens.',
      },
      {
        name: 'side',
        type: union(menuSides),
        default: `'${menuDefaults.side}'`,
        description: 'Side of the trigger it opens on. It flips when there is no room.',
      },
      {
        name: 'align',
        type: union(menuAligns),
        default: `'${menuDefaults.align}'`,
        description: 'Alignment along the trigger. start and end follow the reading direction.',
      },
      {
        name: 'sideOffset',
        type: 'number',
        default: '4',
        description: 'Gap to the trigger, in pixels.',
      },
      {
        name: 'alignOffset',
        type: 'number',
        default: '0',
        description: 'Shift along the trigger, in pixels.',
      },
      {
        name: 'collisionPadding',
        type: 'number',
        description: 'Space to keep from the viewport edges, in pixels.',
      },
      {
        name: 'anchor',
        type: 'Anchor | string | null',
        description:
          'Positions it against another element, a CSS selector or a { x, y } point instead of the trigger.',
      },
      {
        name: 'container',
        type: 'Element | DocumentFragment | null',
        description:
          'Renders the panel inside this element, for shadow roots, iframes or a stacking context.',
      },
      {
        name: 'finalFocus',
        type: "'trigger' | 'none' | string | HTMLElement | (() => HTMLElement | null | undefined)",
        default: "'trigger'",
        description: 'Where focus goes when it closes while focus is inside.',
      },
      {
        name: 'keepMounted',
        type: 'boolean',
        default: 'false',
        description: 'Keeps the closed panel in the page, hidden.',
      },
      {
        name: 'size',
        type: union(menuSizes),
        default: `'${menuDefaults.size}'`,
        description: 'Padding, text, icon and shortcut size of every item.',
      },
      {
        name: 'radius',
        type: 'string | number',
        default: `'${menuDefaults.radius}'`,
        description:
          'Radius of the panel and the item highlight. A theme radius, a number of pixels or a CSS length.',
      },
      {
        name: 'ui',
        type: 'MenuUi',
        typeLink: '#ui',
        description:
          'HTML attributes for every node. The item keys receive each item context. See UI.',
      },
    ],
    configs: [
      {
        id: 'menu-item',
        title: 'MenuItem',
        description:
          'An item, a checkbox item, a radio group, a label or a separator, told apart by type.',
        rows: [
          {
            name: 'type',
            type: "'item' | 'checkbox' | 'radio-group' | 'label' | 'separator'",
            default: "'item'",
            description: 'What the entry is.',
          },
          {
            name: 'value',
            type: 'string',
            description: 'Passed to @action when a plain item runs. Required on checkbox items.',
          },
          { name: 'label', type: 'string', description: 'Text of the item, used by typeahead.' },
          { name: 'description', type: 'string', description: 'Muted line under the label.' },
          { name: 'icon', type: 'IconName', description: 'Icon before the label.' },
          {
            name: 'color',
            type: 'string',
            description: 'A palette token or a hexadecimal color for the text and highlight.',
          },
          {
            name: 'shortcut',
            type: 'string',
            description:
              'Shortcut hint shown at the end, like mod+s, and set as aria-keyshortcuts. Plain items only.',
          },
          {
            name: 'disabled',
            type: 'boolean',
            description: 'Keeps the item focusable but stops it from running.',
          },
          {
            name: 'closeOnSelect',
            type: 'boolean',
            description:
              'Whether running it closes the menu. true for plain items, false for checkbox and radio items.',
          },
          {
            name: 'href',
            type: 'string',
            description: 'Renders a plain item as a link.',
          },
          {
            name: 'to',
            type: 'string | RouteLocationRaw',
            description: 'Renders a plain item as a Vue Router link.',
          },
          {
            name: 'target',
            type: 'string',
            description: 'Where a link item opens, like _blank.',
          },
          {
            name: 'children',
            type: 'MenuItem[] | MenuItem[][]',
            typeLink: '#menu-item',
            description: 'Opens these entries in a submenu.',
          },
          {
            name: 'slot',
            type: 'string',
            description:
              'Renders this item with the {slot}-item, -leading, -label and -trailing slots.',
          },
          {
            name: 'onSelect',
            type: '(event: Event) => unknown',
            description:
              'Runs when a plain item is chosen. event.preventDefault() keeps the menu open and skips @action; a Promise keeps the item pending.',
          },
          {
            name: 'checked',
            type: 'boolean',
            description: 'Whether a checkbox item is on, to control it.',
          },
          {
            name: 'defaultChecked',
            type: 'boolean',
            description: 'Whether a checkbox item starts on when uncontrolled.',
          },
          {
            name: 'onUpdateChecked',
            type: '(checked: boolean) => void',
            description: 'Runs when a checkbox item toggles.',
          },
          {
            name: 'name',
            type: 'string',
            description:
              'Names a radio group in @valueChange. Give it one when the group shows only sometimes.',
          },
          {
            name: 'items',
            type: 'MenuRadioItem[]',
            description:
              'The options of a radio group: value, label, description, icon, color, disabled, closeOnSelect and slot.',
          },
          {
            name: 'value / defaultValue',
            type: 'string | null',
            description: 'Selected value of a radio group, controlled or at first.',
          },
          {
            name: 'onUpdateValue',
            type: '(value: string) => void',
            description: 'Runs when a radio group selects another value.',
          },
        ],
      },
      {
        id: 'menu-item-context',
        title: 'MenuItemContext',
        rows: [
          {
            name: 'item',
            type: 'MenuActionItem | MenuCheckboxItem | MenuRadioItem',
            typeLink: '#menu-item',
            description: 'The item, as passed in items.',
          },
          {
            name: 'highlighted',
            type: 'boolean',
            description: 'Whether it has focus or is under the pointer.',
          },
          { name: 'disabled', type: 'boolean', description: 'Whether it is disabled.' },
          { name: 'pending', type: 'boolean', description: 'Whether its action is running.' },
          {
            name: 'checked',
            type: 'boolean',
            description: 'Whether a checkbox or radio item is on.',
          },
          { name: 'open', type: 'boolean', description: 'Whether its submenu is open.' },
        ],
      },
    ],
    emits: [
      {
        name: 'update:open',
        type: '(open: boolean) => void',
        description: 'Runs when it opens or closes. Not when the change is canceled.',
      },
      {
        name: 'openChange',
        type: '(open: boolean, details: MenuOpenChangeDetails) => void',
        description:
          'Runs before it opens or closes. details.reason says why, such as trigger-press, item-press or escape-key, and details.cancel() stops it.',
      },
      {
        name: 'openChangeComplete',
        type: '(open: boolean) => void',
        description: 'Runs once it has opened or closed, after the animation.',
      },
      {
        name: 'dismissAttempt',
        type: '(details: MenuDismissAttemptDetails) => void',
        description:
          'Runs when dismissible is false and Escape or an outside press tried to close it.',
      },
      {
        name: 'action',
        type: '(value: string, details: MenuActionDetails) => unknown',
        description:
          'Runs for every plain item with a value, submenus included. Return a Promise to keep the item pending.',
      },
      {
        name: 'checkedChange',
        type: '(checked: boolean, details: MenuCheckedChangeDetails) => void',
        description:
          'Runs before any checkbox item toggles. details.value names it, and details.cancel() stops it.',
      },
      {
        name: 'valueChange',
        type: '(value: string, details: MenuValueChangeDetails) => void',
        description:
          'Runs before any radio group changes. details.group names it, and details.cancel() stops it.',
      },
    ],
    ui: [
      { node: 'content', tag: 'div', state: contentState, kept: 'id, role, popover, style' },
      { node: 'group', tag: 'div', kept: 'role, aria-labelledby' },
      { node: 'label', tag: 'div', kept: 'id' },
      { node: 'separator', tag: 'div', kept: 'role' },
      {
        node: 'item',
        tag: 'div | a',
        ...itemContext,
        kept: 'id, role, tabindex, aria-checked, aria-disabled',
      },
      { node: 'itemIcon', tag: 'svg', ...itemContext },
      { node: 'itemLabel', tag: 'span', ...itemContext },
      { node: 'itemDescription', tag: 'span', ...itemContext },
      { node: 'itemShortcut', tag: 'kbd', ...itemContext },
      { node: 'itemIndicator', tag: 'span', ...itemContext },
      { node: 'itemChevron', tag: 'svg', ...itemContext },
    ],
    slots: [
      {
        name: 'default',
        type: triggerState,
        typePre: true,
        description:
          'The trigger. Its first element gets the menu attributes, listeners and ref, so put one element or component, not plain text. shortcut is the shortcut prop formatted for the platform.',
      },
      {
        name: 'item',
        ...itemContextSlot,
        description: 'The whole content of each item; replaces its icon, text and trailing part.',
      },
      {
        name: 'leading',
        ...itemContextSlot,
        description: 'Content before the label of each item; replaces the icon.',
      },
      {
        name: 'label',
        ...itemContextSlot,
        description: 'Content of the label of each item; replaces item.label.',
      },
      {
        name: 'trailing',
        ...itemContextSlot,
        description:
          'Content after the label of each item; replaces the shortcut. The check and the submenu chevron stay.',
      },
      {
        name: '{slot}-item, {slot}-leading, {slot}-label, {slot}-trailing',
        ...itemContextSlot,
        description:
          'The same, for the items whose slot is {slot}; they win over the shared slots.',
      },
    ],
    expose: [
      {
        name: 'setOpen',
        type: '(open: boolean, options?) => boolean',
        description: 'Opens or closes it. Returns false when the change is canceled or unchanged.',
      },
      { name: 'close', type: '(options?) => boolean', description: 'Closes it.' },
      { name: 'toggle', type: '(options?) => boolean', description: 'Opens or closes it.' },
      { name: 'isOpen', type: '() => boolean', description: 'Whether it is open.' },
      { name: 'focus', type: '() => void', description: 'Moves focus to the trigger.' },
    ],
  },
}

export default menu
