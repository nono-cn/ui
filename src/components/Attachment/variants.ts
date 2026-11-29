import { cva } from 'class-variance-authority'
import { attachmentDefaults } from '@/components/Attachment/constants'
import type {
  AttachmentOrientation,
  AttachmentSize,
  AttachmentStatus,
  AttachmentVariant,
} from '@/components/Attachment/types'

const statuses = {
  idle: '',
  uploading: '',
  error: '',
} satisfies Record<AttachmentStatus, string>

const sizes = {
  xs: '',
  sm: '',
  md: '',
  lg: '',
  xl: '',
} satisfies Record<AttachmentSize, string>

const orientations = {
  horizontal: '',
  vertical: '',
} satisfies Record<AttachmentOrientation, string>

const defaultVariants = {
  variant: attachmentDefaults.variant,
  size: attachmentDefaults.size,
  orientation: attachmentDefaults.orientation,
  status: attachmentDefaults.status,
}

export const attachmentVariants = cva('group/attachment relative flex max-w-full min-w-0', {
  variants: {
    variant: {
      card: 'rounded-(--attachment-radius) border border-border bg-card text-card-foreground',
      thumbnail: 'shrink-0 text-foreground',
    } satisfies Record<AttachmentVariant, string>,
    size: {
      xs: 'text-xs',
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-sm',
      xl: 'text-base',
    } satisfies Record<AttachmentSize, string>,
    orientation: orientations,
    status: statuses,
  },
  compoundVariants: [
    { variant: 'card', orientation: 'horizontal', class: 'w-fit items-center' },
    { variant: 'card', orientation: 'vertical', class: 'shrink-0 flex-col' },
    { variant: 'card', size: 'xs', class: 'gap-1.5 p-1' },
    { variant: 'card', size: 'sm', class: 'gap-2 p-1.5' },
    { variant: 'card', size: 'md', class: 'gap-2.5 p-2' },
    { variant: 'card', size: 'lg', class: 'gap-3 p-2.5' },
    { variant: 'card', size: 'xl', class: 'gap-3.5 p-3' },
    { variant: 'card', orientation: 'horizontal', size: 'xs', class: 'pe-1.5' },
    { variant: 'card', orientation: 'horizontal', size: 'sm', class: 'pe-2' },
    { variant: 'card', orientation: 'horizontal', size: 'md', class: 'min-w-40 pe-2.5' },
    { variant: 'card', orientation: 'horizontal', size: 'lg', class: 'min-w-48 pe-3' },
    { variant: 'card', orientation: 'horizontal', size: 'xl', class: 'min-w-56 pe-3.5' },
    { variant: 'card', orientation: 'vertical', size: 'xs', class: 'w-20' },
    { variant: 'card', orientation: 'vertical', size: 'sm', class: 'w-24' },
    { variant: 'card', orientation: 'vertical', size: 'md', class: 'w-32' },
    { variant: 'card', orientation: 'vertical', size: 'lg', class: 'w-40' },
    { variant: 'card', orientation: 'vertical', size: 'xl', class: 'w-48' },
    { variant: 'thumbnail', size: 'xs', class: 'w-10' },
    { variant: 'thumbnail', size: 'sm', class: 'w-12' },
    { variant: 'thumbnail', size: 'md', class: 'w-14' },
    { variant: 'thumbnail', size: 'lg', class: 'w-20' },
    { variant: 'thumbnail', size: 'xl', class: 'w-30' },
    { variant: 'card', status: 'error', class: 'border-error/40' },
  ],
  defaultVariants,
})

export const attachmentMediaVariants = cva(
  'relative flex shrink-0 items-center justify-center overflow-hidden bg-muted text-muted-foreground',
  {
    variants: {
      variant: {
        card: 'rounded-[max(0px,calc(var(--attachment-radius)-0.25rem))]',
        thumbnail:
          'aspect-square w-full rounded-(--attachment-radius) outline -outline-offset-1 outline-border',
      } satisfies Record<AttachmentVariant, string>,
      size: sizes,
      orientation: orientations,
      status: {
        ...statuses,
        error: 'bg-error/10 text-error',
      },
    },
    compoundVariants: [
      { variant: 'card', orientation: 'vertical', class: 'aspect-square w-full' },
      { variant: 'card', orientation: 'horizontal', size: 'xs', class: 'size-7' },
      { variant: 'card', orientation: 'horizontal', size: 'sm', class: 'size-8' },
      { variant: 'card', orientation: 'horizontal', size: 'md', class: 'size-10' },
      { variant: 'card', orientation: 'horizontal', size: 'lg', class: 'size-12' },
      { variant: 'card', orientation: 'horizontal', size: 'xl', class: 'size-14' },
      { variant: 'thumbnail', status: 'error', class: 'outline-error/40' },
    ],
    defaultVariants,
  },
)

export const attachmentImageVariants = cva('size-full object-cover', {
  variants: {
    status: {
      ...statuses,
      uploading: 'opacity-50',
      error: 'opacity-50',
    },
  },
  defaultVariants: { status: attachmentDefaults.status },
})

export const attachmentStatusVariants = cva('absolute inset-0 flex items-center justify-center')

export const attachmentIconVariants = cva('absolute', {
  variants: {
    variant: {
      card: '',
      thumbnail: '',
    } satisfies Record<AttachmentVariant, string>,
    size: {
      xs: 'size-3.5',
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
      xl: 'size-7',
    } satisfies Record<AttachmentSize, string>,
    orientation: orientations,
  },
  compoundVariants: [{ variant: 'card', orientation: 'vertical', class: 'scale-150' }],
  defaultVariants: {
    variant: attachmentDefaults.variant,
    size: attachmentDefaults.size,
    orientation: attachmentDefaults.orientation,
  },
})

export const attachmentBodyVariants = cva('flex min-w-0 flex-1 flex-col', {
  variants: {
    variant: {
      card: '',
      thumbnail: 'sr-only',
    } satisfies Record<AttachmentVariant, string>,
    orientation: orientations,
  },
  compoundVariants: [{ variant: 'card', orientation: 'vertical', class: 'px-0.5' }],
  defaultVariants: {
    variant: attachmentDefaults.variant,
    orientation: attachmentDefaults.orientation,
  },
})

export const attachmentLabelVariants = cva('truncate font-medium', {
  variants: {
    status: {
      ...statuses,
      uploading: 'shimmer',
    },
  },
  defaultVariants: { status: attachmentDefaults.status },
})

export const attachmentDescriptionVariants = cva('truncate', {
  variants: {
    size: {
      xs: 'text-[10px]/3',
      sm: 'text-[11px]/4',
      md: 'text-xs',
      lg: 'text-xs',
      xl: 'text-sm',
    } satisfies Record<AttachmentSize, string>,
    status: {
      ...statuses,
      idle: 'text-muted-foreground',
      uploading: 'text-muted-foreground',
      error: 'text-error',
    },
  },
  defaultVariants: {
    size: attachmentDefaults.size,
    status: attachmentDefaults.status,
  },
})

export const attachmentActionsVariants = cva('flex shrink-0 items-center gap-1', {
  variants: {
    variant: {
      card: '',
      thumbnail: [
        'absolute -end-1.5 -top-1.5 transition-opacity',
        '[@media(hover:hover)]:opacity-0 group-focus-within/attachment:opacity-100 group-hover/attachment:opacity-100',
        '[&>[data-ui=attachment-close-button]]:bg-foreground [&>[data-ui=attachment-close-button]]:text-background [&>[data-ui=attachment-close-button]]:hover:bg-foreground/90',
      ],
    } satisfies Record<AttachmentVariant, string | string[]>,
    orientation: orientations,
  },
  compoundVariants: [
    {
      variant: 'card',
      orientation: 'vertical',
      class: [
        'absolute end-2.5 top-2.5',
        '[&>[data-ui=attachment-close-button]]:bg-background/75 [&>[data-ui=attachment-close-button]]:backdrop-blur-xs',
      ],
    },
  ],
  defaultVariants: {
    variant: attachmentDefaults.variant,
    orientation: attachmentDefaults.orientation,
  },
})
