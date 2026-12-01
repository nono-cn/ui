import { cva } from 'class-variance-authority'

export const fieldSetVariants = cva('flex w-full min-w-0 flex-col gap-6')

export const fieldSetLegendVariants = cva(
  'mb-3 text-base leading-none font-medium text-foreground data-disabled:opacity-50',
)

export const fieldSetDescriptionVariants = cva(
  'text-sm text-muted-foreground data-disabled:opacity-50 [[data-ui=field-set-legend]+&]:-mt-1.5',
)

export const fieldSetGroupVariants = cva('flex w-full flex-col gap-7')
