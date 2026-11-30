import { cva } from 'class-variance-authority'
import { menuDefaults } from '@/components/Menu/constants'
import type { MenuSize } from '@/components/Menu/types'

export const menuContentVariants = cva([
  'z-50 m-0 flex max-h-(--available-height) max-w-(--available-width) min-w-40 flex-col overflow-y-auto',
  'rounded-(--menu-radius) border bg-popover p-1 text-popover-foreground shadow-md outline-none',
  'origin-(--transform-origin) transition-[opacity,scale] duration-150 motion-reduce:transition-opacity',
  'data-starting-style:scale-95 data-starting-style:opacity-0',
  'data-ending-style:scale-95 data-ending-style:opacity-0',
])

export const menuGroupVariants = cva('flex flex-col')

export const menuLabelVariants = cva('font-medium text-muted-foreground select-none', {
  variants: {
    size: {
      xs: 'px-1.5 py-1 text-xs',
      sm: 'px-2 py-1 text-xs',
      md: 'px-2 py-1.5 text-xs',
      lg: 'px-2.5 py-2 text-sm',
      xl: 'px-3 py-2.5 text-base',
    } satisfies Record<MenuSize, string>,
  },
  defaultVariants: { size: menuDefaults.size },
})

export const menuSeparatorVariants = cva('-mx-1 my-1 h-px shrink-0 bg-border')

export const menuItemVariants = cva(
  [
    'relative flex w-full cursor-default items-center text-start text-inherit no-underline outline-none select-none',
    'rounded-[max(0px,calc(var(--menu-radius)-var(--spacing)))] transition-colors',
    'focus:bg-accent focus:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-progress',
  ],
  {
    variants: {
      size: {
        xs: 'gap-1.5 px-1.5 py-1 text-xs',
        sm: 'gap-1.5 px-2 py-1 text-sm',
        md: 'gap-2 px-2 py-1.5 text-sm',
        lg: 'gap-2 px-2.5 py-2 text-base',
        xl: 'gap-2.5 px-3 py-2.5 text-lg',
      } satisfies Record<MenuSize, string>,
      colored: {
        true: [
          'text-(--menu-item-color)',
          'focus:bg-(--menu-item-color)/10 focus:text-(--menu-item-color)',
          'data-open:bg-(--menu-item-color)/10 data-open:text-(--menu-item-color)',
        ],
        false: '',
      },
    },
    defaultVariants: { size: menuDefaults.size, colored: false },
  },
)

const slotSizes = {
  xs: 'size-3',
  sm: 'size-3.5',
  md: 'size-4',
  lg: 'size-5',
  xl: 'size-5',
} satisfies Record<MenuSize, string>

export const menuItemLeadingVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: { size: slotSizes },
  defaultVariants: { size: menuDefaults.size },
})

export const menuItemIconVariants = cva('size-full')

export const menuItemTextVariants = cva('flex min-w-0 flex-1 flex-col')

export const menuItemLabelVariants = cva('truncate')

export const menuItemDescriptionVariants = cva('truncate text-[0.875em] text-muted-foreground')

export const menuItemTrailingVariants = cva('ms-auto inline-flex shrink-0 items-center gap-1.5')

export const menuItemShortcutVariants = cva('ps-2')

export const menuItemIndicatorVariants = cva('inline-flex shrink-0', {
  variants: { size: slotSizes },
  defaultVariants: { size: menuDefaults.size },
})

export const menuItemChevronVariants = cva('shrink-0 rtl:-scale-x-100', {
  variants: { size: slotSizes },
  defaultVariants: { size: menuDefaults.size },
})

export const menuShortcutSizes = {
  xs: 'sm',
  sm: 'sm',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
} as const satisfies Record<MenuSize, 'sm' | 'md' | 'lg'>
