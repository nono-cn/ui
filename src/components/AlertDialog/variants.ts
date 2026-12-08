import { cva } from 'class-variance-authority'

export const alertDialogBackdropVariants = cva([
  'fixed inset-0 z-50 bg-overlay backdrop-blur-xs',
  'transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0',
])

export const alertDialogContentVariants = cva([
  'fixed inset-0 z-50 m-auto grid h-fit w-[calc(100%-2rem)] max-w-lg gap-6 rounded-xl',
  'border bg-background p-6 text-sm text-foreground shadow-lg outline-none',
  'transition-[opacity,scale] duration-150 motion-reduce:transition-opacity',
  'data-starting-style:scale-95 data-starting-style:opacity-0',
  'data-ending-style:scale-95 data-ending-style:opacity-0',
])

export const alertDialogHeaderVariants = cva(
  'grid place-items-center gap-1.5 text-center sm:place-items-start sm:text-start',
  {
    variants: {
      media: {
        true: 'sm:grid-cols-[auto_1fr] sm:gap-x-4',
        false: '',
      },
    },
    defaultVariants: { media: false },
  },
)

export const alertDialogMediaVariants = cva('mb-2 flex sm:row-span-2 sm:mb-0')

function headerTextVariants(base: string) {
  return cva(base, {
    variants: {
      media: {
        true: 'sm:col-start-2',
        false: '',
      },
    },
    defaultVariants: { media: false },
  })
}

export const alertDialogLabelVariants = headerTextVariants(
  'm-0 text-lg leading-tight font-semibold font-(family-name:--font-heading) [text-transform:var(--heading-transform)]',
)

export const alertDialogDescriptionVariants = headerTextVariants(
  'm-0 text-sm text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
)

export const alertDialogBodyVariants = cva('min-w-0')

export const alertDialogFooterVariants = cva(
  'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
)
