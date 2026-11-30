import type { ChangeDetails, DismissAttemptDetails, PortalProps, PositionProps } from '@ui-sdk/core'
import type {
  MenuActionDetails,
  MenuCheckedChangeDetails,
  MenuController,
  MenuDismissReason,
  MenuFinalFocus,
  MenuOpenChangeReason,
  MenuValueChangeDetails,
} from '@ui-sdk/core/menu'
import type { menuAligns, menuSides, menuSizes } from '@/components/Menu/constants'
import type { LinkTo } from '@/components/Link/types'
import type { Radius } from '@/composables/useTheme'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type MenuSide = (typeof menuSides)[number]

export type MenuAlign = (typeof menuAligns)[number]

export type MenuSize = (typeof menuSizes)[number]

export type MenuModal = boolean | 'pointer'

export type MenuOpenChangeDetails = ChangeDetails<MenuOpenChangeReason>

export type MenuDismissAttemptDetails = DismissAttemptDetails<MenuDismissReason>

interface MenuEntryBase {
  label?: string
  description?: string
  icon?: IconName
  color?: string
  disabled?: boolean
  slot?: string
}

export interface MenuActionItem extends MenuEntryBase {
  type?: 'item'
  value?: string
  shortcut?: string
  closeOnSelect?: boolean
  href?: string
  to?: LinkTo
  target?: string
  children?: MenuItems
  onSelect?: (event: Event) => unknown
}

export interface MenuCheckboxItem extends MenuEntryBase {
  type: 'checkbox'
  value: string
  checked?: boolean
  defaultChecked?: boolean
  closeOnSelect?: boolean
  onUpdateChecked?: (checked: boolean) => void
}

export interface MenuRadioItem extends MenuEntryBase {
  value: string
  closeOnSelect?: boolean
}

export interface MenuRadioGroupItem {
  type: 'radio-group'
  name?: string
  label?: string
  value?: string | null
  defaultValue?: string | null
  items: MenuRadioItem[]
  onUpdateValue?: (value: string) => void
}

export interface MenuLabelItem {
  type: 'label'
  label: string
}

export interface MenuSeparatorItem {
  type: 'separator'
}

export type MenuItem =
  MenuActionItem | MenuCheckboxItem | MenuRadioGroupItem | MenuLabelItem | MenuSeparatorItem

export type MenuItems = MenuItem[] | MenuItem[][]

export type MenuSelectableItem = MenuActionItem | MenuCheckboxItem | MenuRadioItem

export interface MenuItemContext {
  item: MenuSelectableItem
  highlighted: boolean
  disabled: boolean
  pending: boolean
  checked: boolean
  open: boolean
}

export interface MenuTriggerState {
  open: boolean
  disabled: boolean
}

export interface MenuTriggerSlotProps extends MenuTriggerState {
  shortcut: string
}

export interface MenuContentState {
  open: boolean
  nested: boolean
}

export interface MenuUi {
  content?: UiResolver<MenuContentState>
  group?: UiResolver
  label?: UiResolver
  separator?: UiResolver
  item?: UiResolver<MenuItemContext>
  itemIcon?: UiResolver<MenuItemContext>
  itemLabel?: UiResolver<MenuItemContext>
  itemDescription?: UiResolver<MenuItemContext>
  itemShortcut?: UiResolver<MenuItemContext>
  itemIndicator?: UiResolver<MenuItemContext>
  itemChevron?: UiResolver<MenuItemContext>
}

export interface MenuProps {
  items?: MenuItems
  open?: boolean
  defaultOpen?: boolean
  modal?: MenuModal
  dismissible?: boolean
  disabled?: boolean
  shortcut?: string
  loop?: boolean
  delay?: number
  side?: MenuSide
  align?: MenuAlign
  sideOffset?: number
  alignOffset?: number
  collisionPadding?: number
  anchor?: PositionProps['anchor']
  container?: PortalProps['container']
  finalFocus?: MenuFinalFocus
  keepMounted?: boolean
  size?: MenuSize
  radius?: Radius
  ui?: MenuUi
  onAction?: (value: string, details: MenuActionDetails) => unknown
}

export interface MenuEmits {
  'update:open': [open: boolean]
  openChange: [open: boolean, details: MenuOpenChangeDetails]
  openChangeComplete: [open: boolean]
  dismissAttempt: [details: MenuDismissAttemptDetails]
  checkedChange: [checked: boolean, details: MenuCheckedChangeDetails]
  valueChange: [value: string, details: MenuValueChangeDetails]
}

type MenuItemSlot = ((props: MenuItemContext) => unknown) | undefined

export interface MenuItemSlots {
  item?(props: MenuItemContext): unknown
  leading?(props: MenuItemContext): unknown
  label?(props: MenuItemContext): unknown
  trailing?(props: MenuItemContext): unknown
  [slot: `${string}-item`]: MenuItemSlot
  [slot: `${string}-leading`]: MenuItemSlot
  [slot: `${string}-label`]: MenuItemSlot
  [slot: `${string}-trailing`]: MenuItemSlot
}

export interface MenuSlots extends MenuItemSlots {
  default?(props: MenuTriggerSlotProps): unknown
}

export type MenuExpose = Pick<MenuController, 'setOpen' | 'close' | 'toggle' | 'isOpen' | 'focus'>
