import { cva } from 'class-variance-authority'

export const transcriptionVariants = cva('text-sm leading-relaxed text-foreground')

export const transcriptionSegmentVariants = cva(
  [
    'rounded-sm transition-colors',
    'data-[state=active]:text-(--primary-text) data-[state=future]:text-muted-foreground/70 data-[state=past]:text-muted-foreground',
  ],
  {
    variants: {
      seekable: {
        true: 'cursor-pointer outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-neutral/30',
        false: '',
      },
    },
    defaultVariants: { seekable: false },
  },
)
