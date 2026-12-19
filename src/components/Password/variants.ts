import { cva } from 'class-variance-authority'
import { passwordDefaults } from '@/components/Password/constants'
import type { InputSize, InputVariant } from '@/components/Input/types'

export const passwordRootVariants = cva(
  [
    'inline-flex w-full min-w-0 items-center rounded-md border text-foreground',
    'transition-[color,background-color,border-color,box-shadow]',
    'has-[input:focus-visible]:border-(--input-color-text) has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-(--input-color-text)/30',
    'has-[input[aria-invalid=true]]:border-error has-[input[aria-invalid=true]:focus-visible]:ring-error/30',
    'data-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        xs: 'h-7 px-2 text-xs',
        sm: 'h-8 px-2.5 text-sm',
        md: 'h-9 px-3 text-base',
        lg: 'h-10 px-3.5 text-lg',
        xl: 'h-11 px-4 text-xl',
      } satisfies Record<InputSize, string>,
      variant: {
        outline: 'border-input dark:bg-input/30',
        soft: 'border-transparent bg-muted/50 interactive:hover:bg-muted has-[input:focus-visible]:bg-muted',
        subtle: 'border-input bg-muted',
        plain: 'border-transparent',
      } satisfies Record<InputVariant, string>,
      highlight: {
        true: 'border-(--input-color-text)',
        false: '',
      },
    },
    defaultVariants: {
      size: passwordDefaults.size,
      variant: passwordDefaults.variant,
      highlight: false,
    },
  },
)

export const passwordInputVariants = cva(
  'h-full w-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground data-disabled:cursor-not-allowed',
)

export const passwordLeadingVariants = cva(
  'flex shrink-0 items-center pe-2 text-muted-foreground',
  {
    variants: {
      size: {
        xs: '[&>svg]:size-3',
        sm: '[&>svg]:size-3.5',
        md: '[&>svg]:size-4',
        lg: '[&>svg]:size-4.5',
        xl: '[&>svg]:size-5',
      } satisfies Record<InputSize, string>,
    },
    defaultVariants: { size: passwordDefaults.size },
  },
)

export const passwordTrailingVariants = cva(
  'flex shrink-0 items-center gap-1.5 self-stretch py-1 ps-2 text-muted-foreground',
  {
    variants: {
      size: {
        xs: '[&>svg]:size-3',
        sm: '[&>svg]:size-3.5',
        md: '[&>svg]:size-4',
        lg: '[&>svg]:size-4.5',
        xl: '[&>svg]:size-5',
      } satisfies Record<InputSize, string>,
    },
    defaultVariants: { size: passwordDefaults.size },
  },
)

export const passwordIconVariants = cva('pointer-events-none shrink-0')

export const passwordToggleVariants = cva(
  [
    'ms-2 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground',
    'transition-[color,box-shadow] outline-none interactive:hover:text-foreground',
    'focus-visible:ring-[3px] focus-visible:ring-(--input-color-text)/30',
    'data-disabled:cursor-not-allowed data-disabled:interactive:hover:text-muted-foreground',
  ],
  {
    variants: {
      size: {
        xs: 'size-3',
        sm: 'size-4',
        md: 'size-5',
        lg: 'size-6',
        xl: 'size-7',
      } satisfies Record<InputSize, string>,
    },
    defaultVariants: { size: passwordDefaults.size },
  },
)
