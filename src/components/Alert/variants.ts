import { cva } from 'class-variance-authority'
import { alertDefaults } from '@/components/Alert/constants'
import type { AlertVariant } from '@/components/Alert/types'

export const alertVariants = cva(
  'grid w-full grid-cols-[auto_1fr_auto] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm',
  {
    variants: {
      variant: {
        solid: 'border-transparent bg-(--alert-color) text-(--alert-color-foreground)',
        outline: 'border-(--alert-color-text)/40 bg-transparent text-(--alert-color-text)',
        plain: 'border-transparent bg-transparent text-(--alert-color-text)',
        subtle: 'border-(--alert-color-text)/20 bg-(--alert-color)/10 text-(--alert-color-text)',
        soft: 'border-transparent bg-(--alert-color)/10 text-(--alert-color-text)',
      } satisfies Record<AlertVariant, string>,
    },
    defaultVariants: {
      variant: alertDefaults.variant,
    },
  },
)

export const alertLeadingVariants = cva(
  'me-3 flex size-4 translate-y-0.5 items-center justify-center [&>svg]:size-full',
)

export const alertLabelVariants = cva('col-start-2 truncate font-medium')

export const alertDescriptionVariants = cva('col-start-2 min-w-0 text-current/80 break-words')

export const alertCloseVariants = cva('col-start-3 row-start-1 -my-1.5 ms-2 -me-2 flex', {
  variants: {
    twoRows: {
      true: 'row-span-2',
      false: '',
    },
  },
  defaultVariants: { twoRows: false },
})

export const alertCloseButtonVariants = cva('rounded-full')
