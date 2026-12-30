import { cva } from 'class-variance-authority'
import { announcementDefaults } from '@/components/Announcement/constants'
import type { AnnouncementVariant } from '@/components/Announcement/types'

export const announcementVariants = cva(
  [
    'inline-flex w-fit max-w-full items-center gap-2 rounded-lg border border-border bg-background py-1 pe-3 text-start text-sm text-foreground shadow-xs outline-none transition-[background-color,box-shadow]',
    'focus-visible:ring-[3px] focus-visible:ring-neutral/30',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
    'pressable:cursor-pointer pressable:hover:bg-muted/50 pressable:active:bg-muted',
  ],
  {
    variants: {
      leading: {
        true: 'ps-1',
        false: 'ps-3',
      },
    },
    defaultVariants: { leading: false },
  },
)

export const announcementBadgeVariants = cva(
  'flex min-h-5 shrink-0 items-center gap-1 rounded-sm border px-1.5 text-xs font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        solid:
          'border-transparent bg-(--announcement-color) text-(--announcement-color-foreground)',
        outline:
          'border-(--announcement-color-text)/40 bg-transparent text-(--announcement-color-text)',
        plain: 'border-transparent bg-transparent text-(--announcement-color-text)',
        subtle:
          'border-(--announcement-color-text)/20 bg-(--announcement-color)/10 text-(--announcement-color-text)',
        soft: 'border-transparent bg-(--announcement-color)/10 text-(--announcement-color-text)',
      } satisfies Record<AnnouncementVariant, string>,
    },
    defaultVariants: { variant: announcementDefaults.variant },
  },
)

export const announcementIconVariants = cva('size-3.5')

export const announcementLabelVariants = cva('min-w-0 truncate')

export const announcementTrailingVariants = cva('flex shrink-0 items-center')
