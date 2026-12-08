import { cva } from 'class-variance-authority'
import { iconTileDefaults } from '@/components/IconTile/constants'
import type { IconTileSize, IconTileVariant } from '@/components/IconTile/types'

export const iconTileVariants = cva(
  'relative isolate inline-flex shrink-0 items-center justify-center rounded-md border align-middle select-none [&_svg]:size-(--icon-tile-icon-size)',
  {
    variants: {
      size: {
        xs: 'size-6 [--icon-tile-icon-size:calc(var(--spacing)*3.5)] [--icon-tile-inset:calc(var(--spacing)*0.5)]',
        sm: 'size-8 [--icon-tile-icon-size:calc(var(--spacing)*4)] [--icon-tile-inset:calc(var(--spacing)*0.5)]',
        md: 'size-10 [--icon-tile-icon-size:calc(var(--spacing)*4.5)] [--icon-tile-inset:calc(var(--spacing)*0.75)]',
        lg: 'size-12 [--icon-tile-icon-size:calc(var(--spacing)*5.5)] [--icon-tile-inset:calc(var(--spacing)*0.75)]',
        xl: 'size-14 [--icon-tile-icon-size:calc(var(--spacing)*7)] [--icon-tile-inset:calc(var(--spacing)*1)]',
      } satisfies Record<IconTileSize, string>,
      variant: {
        solid: 'border-transparent bg-(--icon-tile-color) text-(--icon-tile-color-foreground)',
        outline: 'border-(--icon-tile-color-text)/40 bg-transparent text-(--icon-tile-color-text)',
        soft: 'border-transparent bg-(--icon-tile-color)/10 text-(--icon-tile-color-text)',
        subtle:
          'border-(--icon-tile-color-text)/20 bg-(--icon-tile-color)/10 text-(--icon-tile-color-text)',
        frame:
          'border-border bg-muted/50 p-(--icon-tile-inset) after:absolute after:inset-(--icon-tile-inset) after:-z-10 after:rounded-[calc(--theme(--radius-md)-var(--icon-tile-inset))] after:border after:border-border after:bg-card after:shadow-xs',
        elevated: 'border-2 border-background shadow-[0_1px_3px_0_rgb(0_0_0/0.14)] dark:border',
      } satisfies Record<IconTileVariant, string>,
      neutral: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { variant: 'elevated', neutral: true, class: 'bg-muted text-accent-foreground' },
      {
        variant: 'elevated',
        neutral: false,
        class: 'bg-(--icon-tile-color) text-(--icon-tile-color-foreground)',
      },
    ],
    defaultVariants: {
      size: iconTileDefaults.size,
      variant: iconTileDefaults.variant,
      neutral: true,
    },
  },
)
