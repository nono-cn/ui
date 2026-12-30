import { cva } from 'class-variance-authority'
import { announcementDefaults } from '@/components/Announcement/constants'
import type { AnnouncementSize, AnnouncementVariant } from '@/components/Announcement/types'

export const announcementVariants = cva(
  [
    'inline-flex w-fit max-w-full items-center rounded-full border border-border bg-background text-start text-foreground outline-none transition-[background-color,box-shadow]',
    'focus-visible:ring-[3px] focus-visible:ring-neutral/30',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
    'pressable:cursor-pointer pressable:hover:bg-muted/50 pressable:active:bg-muted',
  ],
  {
    variants: {
      size: {
        md: 'gap-2 py-1 pe-3 text-sm',
        lg: 'gap-2.5 py-1 pe-3.5 text-base',
        xl: 'gap-3 py-1 pe-4 text-lg',
      } satisfies Record<AnnouncementSize, string>,
      leading: {
        true: '',
        false: '',
      },
    },
    compoundVariants: (
      [
        ['md', 'ps-1', 'ps-3'],
        ['lg', 'ps-1', 'ps-3.5'],
        ['xl', 'ps-1', 'ps-4'],
      ] satisfies [AnnouncementSize, string, string][]
    ).flatMap(([size, withLeading, withoutLeading]) => [
      { size, leading: true, class: withLeading },
      { size, leading: false, class: withoutLeading },
    ]),
    defaultVariants: { size: announcementDefaults.size, leading: false },
  },
)

export const announcementBadgeVariants = cva(
  'flex items-center self-stretch rounded-full border font-medium whitespace-nowrap',
  {
    variants: {
      size: {
        md: 'gap-1 px-1.5 text-xs',
        lg: 'gap-1 px-2 text-sm',
        xl: 'gap-1.5 px-2.5 text-base',
      } satisfies Record<AnnouncementSize, string>,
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
    defaultVariants: { size: announcementDefaults.size, variant: announcementDefaults.variant },
  },
)

export const announcementIconVariants = cva('', {
  variants: {
    size: {
      md: 'size-3',
      lg: 'size-3.5',
      xl: 'size-4',
    } satisfies Record<AnnouncementSize, string>,
  },
  defaultVariants: { size: announcementDefaults.size },
})

export const announcementLabelVariants = cva('min-w-0 truncate font-semibold')

export const announcementTrailingVariants = cva('flex shrink-0 items-center self-stretch')
