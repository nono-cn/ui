import { cva } from 'class-variance-authority'

export const dialogBackdropVariants = cva([
  'fixed inset-0 z-50 bg-overlay backdrop-blur-xs',
  'transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0',
])

export const dialogContentVariants = cva(
  [
    'fixed inset-0 z-50 m-auto flex flex-col gap-4 bg-background p-6 text-sm text-foreground outline-none',
    'data-[presentation=dialog]:transition-[opacity,scale] data-[presentation=dialog]:duration-150',
    'motion-reduce:data-[presentation=dialog]:transition-opacity',
    'data-[presentation=dialog]:data-starting-style:scale-95 data-[presentation=dialog]:data-starting-style:opacity-0',
    'data-[presentation=dialog]:data-ending-style:scale-95 data-[presentation=dialog]:data-ending-style:opacity-0',
    'data-[presentation=sheet]:relative data-[presentation=sheet]:inset-auto data-[presentation=sheet]:m-0',
    'data-[presentation=sheet]:h-auto data-[presentation=sheet]:max-h-[calc(100dvh-2rem)]',
    'data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none',
    'data-[presentation=sheet]:rounded-t-xl data-[presentation=sheet]:rounded-b-none',
    'data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0',
    'data-[presentation=sheet]:pb-[max(1.5rem,env(safe-area-inset-bottom))]',
  ],
  {
    variants: {
      fullscreen: {
        true: 'size-full',
        false:
          'h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg rounded-xl border shadow-lg',
      },
    },
    defaultVariants: { fullscreen: false },
  },
)

export const dialogHeaderVariants = cva('grid gap-1.5 text-start', {
  variants: {
    media: {
      true: 'grid-cols-[auto_1fr] gap-x-4',
      false: '',
    },
    close: {
      true: 'pe-8',
      false: '',
    },
  },
  defaultVariants: { media: false, close: false },
})

export const dialogMediaVariants = cva('row-span-2 flex')

function headerTextVariants(base: string) {
  return cva(base, {
    variants: {
      media: {
        true: 'col-start-2',
        false: '',
      },
    },
    defaultVariants: { media: false },
  })
}

export const dialogLabelVariants = headerTextVariants(
  'm-0 text-lg leading-tight font-semibold font-(family-name:--font-heading) [text-transform:var(--heading-transform)]',
)

export const dialogDescriptionVariants = headerTextVariants(
  'm-0 text-sm text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
)

export const dialogCloseButtonVariants = cva('absolute end-4 top-4 rounded-full')

export const dialogBodyVariants = cva('-mx-6 min-h-0 flex-1 overflow-y-auto px-6')

export const dialogFooterVariants = cva('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end')
