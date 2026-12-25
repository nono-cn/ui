import { cva } from 'class-variance-authority'
import { avatarGroupDefaults } from '@/components/AvatarGroup/constants'
import type { AvatarGroupSize } from '@/components/AvatarGroup/types'

export const avatarGroupVariants = cva(
  'inline-flex items-center align-middle *:not-data-[slot=avatar]:z-0 *:data-[slot=avatar]:bg-background *:data-[slot=avatar]:ring-background',
  {
    variants: {
      size: {
        xs: '*:not-first:-ms-1.5 *:data-[slot=avatar]:ring-2',
        sm: '*:not-first:-ms-2 *:data-[slot=avatar]:ring-2',
        md: '*:not-first:-ms-2.5 *:data-[slot=avatar]:ring-2',
        lg: '*:not-first:-ms-3 *:data-[slot=avatar]:ring-2',
        xl: '*:not-first:-ms-3.5 *:data-[slot=avatar]:ring-3',
        '2xl': '*:not-first:-ms-4 *:data-[slot=avatar]:ring-3',
      } satisfies Record<AvatarGroupSize, string>,
    },
    defaultVariants: { size: avatarGroupDefaults.size },
  },
)
