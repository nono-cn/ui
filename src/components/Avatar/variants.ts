import { cva } from 'class-variance-authority'
import { avatarDefaults } from '@/components/Avatar/constants'
import type { AvatarSize, AvatarVariant } from '@/components/Avatar/types'

export const avatarVariants = cva(
  [
    'group/avatar relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full align-middle select-none',
    'focus-visible:z-10 focus-visible:outline-[3px] focus-visible:outline-(--avatar-color-text)/30',
    'pressable:cursor-pointer',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        xs: 'size-6 text-[10px]',
        sm: 'size-8 text-xs',
        md: 'size-10 text-sm',
        lg: 'size-12 text-base',
        xl: 'size-14 text-lg',
        '2xl': 'size-16 text-xl',
      } satisfies Record<AvatarSize, string>,
    },
    defaultVariants: { size: avatarDefaults.size },
  },
)

export const avatarImageVariants = cva([
  'size-full object-cover transition-[filter]',
  'group-pressable/avatar:group-hover/avatar:brightness-90 group-pressable/avatar:group-active/avatar:brightness-80',
])

export const avatarFallbackVariants = cva(
  'flex size-full items-center justify-center rounded-full border font-medium uppercase transition-[background-color]',
  {
    variants: {
      variant: {
        solid: [
          'border-transparent bg-(--avatar-color) text-(--avatar-color-foreground)',
          'group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/90 group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/80',
        ],
        outline: [
          'border-(--avatar-color-text)/40 bg-transparent text-(--avatar-color-text)',
          'group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/10 group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/20',
        ],
        soft: [
          'border-transparent bg-(--avatar-color)/10 text-(--avatar-color-text)',
          'group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/20 group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/30',
        ],
        subtle: [
          'border-(--avatar-color-text)/20 bg-(--avatar-color)/10 text-(--avatar-color-text)',
          'group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/15 group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/25',
        ],
      } satisfies Record<AvatarVariant, string[]>,
    },
    defaultVariants: { variant: avatarDefaults.variant },
  },
)

export const avatarIconVariants = cva('size-1/2')
