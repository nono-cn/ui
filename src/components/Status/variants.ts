import { cva } from 'class-variance-authority'
import { statusDefaults } from '@/components/Status/constants'
import type { StatusSize } from '@/components/Status/types'

export const statusVariants = cva(
  'relative isolate inline-flex shrink-0 items-center justify-center rounded-full bg-(--status-color) align-middle text-(--status-color-foreground)',
  {
    variants: {
      size: {
        xs: 'size-1.5',
        sm: 'size-2',
        md: 'size-2.5',
        lg: 'size-3',
        xl: 'size-3.5',
      } satisfies Record<StatusSize, string>,
    },
    defaultVariants: { size: statusDefaults.size },
  },
)

export const statusPingVariants = cva(
  'absolute inset-0 -z-1 motion-safe:animate-ping rounded-full bg-(--status-color) opacity-75',
)

export const statusIconVariants = cva('size-4/5')
