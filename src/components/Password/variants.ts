import { cva } from 'class-variance-authority'
import { passwordDefaults } from '@/components/Password/constants'
import type { InputSize, InputVariant } from '@/components/Input/types'

export const passwordRootVariants = cva(
  'relative inline-flex w-full min-w-0 items-center data-disabled:opacity-50',
)

export const passwordInputVariants = cva(
  [
    'w-full min-w-0 rounded-md border bg-transparent text-foreground',
    'placeholder:text-muted-foreground transition-[color,background-color,border-color,box-shadow] outline-none',
    'focus-visible:border-(--input-color-text) focus-visible:ring-[3px] focus-visible:ring-(--input-color-text)/30',
    'aria-invalid:border-error aria-invalid:focus-visible:ring-error/30',
    'data-disabled:cursor-not-allowed',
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
        outline: 'border-input shadow-xs dark:bg-input/30',
        soft: 'border-transparent bg-muted/50 interactive:hover:bg-muted focus-visible:bg-muted',
        subtle: 'border-input bg-muted',
        plain: 'border-transparent',
      } satisfies Record<InputVariant, string>,
      highlight: {
        true: 'border-(--input-color-text)',
        false: '',
      },
      leading: { true: '', false: '' },
      trailing: { true: '', false: '' },
    },
    compoundVariants: [
      { size: 'xs', leading: true, class: 'ps-7' },
      { size: 'sm', leading: true, class: 'ps-8' },
      { size: 'md', leading: true, class: 'ps-9' },
      { size: 'lg', leading: true, class: 'ps-10' },
      { size: 'xl', leading: true, class: 'ps-11' },
      { size: 'xs', trailing: true, class: 'pe-7' },
      { size: 'sm', trailing: true, class: 'pe-8' },
      { size: 'md', trailing: true, class: 'pe-9' },
      { size: 'lg', trailing: true, class: 'pe-10' },
      { size: 'xl', trailing: true, class: 'pe-11' },
    ],
    defaultVariants: {
      size: passwordDefaults.size,
      variant: passwordDefaults.variant,
      highlight: false,
      leading: false,
      trailing: false,
    },
  },
)

export const passwordLeadingVariants = cva(
  'absolute inset-y-0 start-0 flex items-center text-muted-foreground',
  {
    variants: {
      size: {
        xs: 'ps-2 [&>svg]:size-3',
        sm: 'ps-2.5 [&>svg]:size-3.5',
        md: 'ps-3 [&>svg]:size-4',
        lg: 'ps-3.5 [&>svg]:size-4.5',
        xl: 'ps-4 [&>svg]:size-5',
      } satisfies Record<InputSize, string>,
    },
    defaultVariants: { size: passwordDefaults.size },
  },
)

export const passwordTrailingVariants = cva(
  'absolute inset-y-0 end-0 flex items-center gap-1.5 py-1 text-muted-foreground',
  {
    variants: {
      size: {
        xs: 'pe-2 [&>svg]:size-3',
        sm: 'pe-2.5 [&>svg]:size-3.5',
        md: 'pe-3 [&>svg]:size-4',
        lg: 'pe-3.5 [&>svg]:size-4.5',
        xl: 'pe-4 [&>svg]:size-5',
      } satisfies Record<InputSize, string>,
    },
    defaultVariants: { size: passwordDefaults.size },
  },
)

export const passwordIconVariants = cva('pointer-events-none shrink-0')

export const passwordTrailingPaddingVariants = cva('', {
  variants: {
    size: {
      xs: 'pe-11',
      sm: 'pe-14',
      md: 'pe-17',
      lg: 'pe-19',
      xl: 'pe-22',
    } satisfies Record<InputSize, string>,
  },
  defaultVariants: { size: passwordDefaults.size },
})

export const passwordToggleVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground',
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
