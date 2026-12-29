import { cva } from 'class-variance-authority'
import { buttonGroupDefaults } from '@/components/ButtonGroup/constants'
import type { ButtonGroupOrientation } from '@/components/ButtonGroup/types'

export const buttonGroupVariants = cva('inline-flex *:focus-visible:z-1', {
  variants: {
    orientation: {
      horizontal: ['-space-x-px', '*:not-first:rounded-s-none *:not-last:rounded-e-none'],
      vertical: [
        'flex-col -space-y-px *:min-w-full',
        '*:not-first:rounded-t-none *:not-last:rounded-b-none',
      ],
    } satisfies Record<ButtonGroupOrientation, string[]>,
  },
  defaultVariants: { orientation: buttonGroupDefaults.orientation },
})
