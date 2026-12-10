import { cva } from 'class-variance-authority'
import { stepperDefaults } from '@/components/Stepper/constants'
import type { StepperOrientation, StepperSize } from '@/components/Stepper/types'

export const stepperVariants = cva('flex w-full gap-6', {
  variants: {
    orientation: {
      horizontal: 'flex-col',
      vertical: 'flex-row',
    } satisfies Record<StepperOrientation, string>,
    size: {
      xs: '[--stepper-indicator:--spacing(6)] [--stepper-gap:--spacing(2)]',
      sm: '[--stepper-indicator:--spacing(7)] [--stepper-gap:--spacing(2.5)]',
      md: '[--stepper-indicator:--spacing(8)] [--stepper-gap:--spacing(3)]',
      lg: '[--stepper-indicator:--spacing(10)] [--stepper-gap:--spacing(3.5)]',
      xl: '[--stepper-indicator:--spacing(12)] [--stepper-gap:--spacing(4)]',
    } satisfies Record<StepperSize, string>,
  },
  defaultVariants: {
    orientation: stepperDefaults.orientation,
    size: stepperDefaults.size,
  },
})

export const stepperListVariants = cva('m-0 flex list-none p-0', {
  variants: {
    orientation: {
      horizontal: 'w-full flex-row',
      vertical: 'shrink-0 flex-col',
    } satisfies Record<StepperOrientation, string>,
  },
  defaultVariants: { orientation: stepperDefaults.orientation },
})

export const stepperItemVariants = cva('relative flex min-w-0', {
  variants: {
    orientation: {
      horizontal: 'flex-1 flex-col items-center',
      vertical: 'flex-row pb-[calc(var(--stepper-gap)*2)] last:pb-0',
    } satisfies Record<StepperOrientation, string>,
  },
  defaultVariants: { orientation: stepperDefaults.orientation },
})

export const stepperTriggerVariants = cva(
  'group/trigger flex min-w-0 cursor-pointer gap-(--stepper-gap) outline-none aria-disabled:cursor-not-allowed',
  {
    variants: {
      orientation: {
        horizontal: 'flex-col items-center text-center',
        vertical: 'flex-row items-start text-start',
      } satisfies Record<StepperOrientation, string>,
      disabled: {
        true: 'opacity-50',
        false: '',
      },
    },
    defaultVariants: { orientation: stepperDefaults.orientation, disabled: false },
  },
)

export const stepperIndicatorVariants = cva(
  [
    'flex size-(--stepper-indicator) shrink-0 items-center justify-center rounded-full font-medium tabular-nums transition-[background-color,box-shadow,color] motion-reduce:transition-none',
    'group-focus-visible/trigger:outline-[3px] group-focus-visible/trigger:outline-offset-2 group-focus-visible/trigger:outline-(--stepper-color-text)/50',
    'data-[state=complete]:bg-(--stepper-color) data-[state=complete]:text-(--stepper-color-foreground)',
    'data-[state=current]:bg-(--stepper-color) data-[state=current]:text-(--stepper-color-foreground) data-[state=current]:ring-4 data-[state=current]:ring-(--stepper-color)/20',
    'data-[state=upcoming]:border data-[state=upcoming]:border-border data-[state=upcoming]:bg-background data-[state=upcoming]:text-muted-foreground',
  ],
  {
    variants: {
      size: {
        xs: 'text-xs',
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
        xl: 'text-base',
      } satisfies Record<StepperSize, string>,
    },
    defaultVariants: { size: stepperDefaults.size },
  },
)

export const stepperIconVariants = cva('size-1/2')

export const stepperTextVariants = cva('flex min-w-0 flex-col gap-0.5', {
  variants: {
    orientation: {
      horizontal: 'items-center',
      vertical: 'min-h-(--stepper-indicator) justify-center',
    } satisfies Record<StepperOrientation, string>,
  },
  defaultVariants: { orientation: stepperDefaults.orientation },
})

export const stepperLabelVariants = cva(
  'font-medium text-foreground data-[state=upcoming]:text-muted-foreground',
  {
    variants: {
      size: {
        xs: 'text-xs',
        sm: 'text-sm',
        md: 'text-sm',
        lg: 'text-base',
        xl: 'text-base',
      } satisfies Record<StepperSize, string>,
    },
    defaultVariants: { size: stepperDefaults.size },
  },
)

export const stepperDescriptionVariants = cva('text-muted-foreground', {
  variants: {
    size: {
      xs: 'text-xs',
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-sm',
      xl: 'text-base',
    } satisfies Record<StepperSize, string>,
  },
  defaultVariants: { size: stepperDefaults.size },
})

export const stepperSeparatorVariants = cva(
  'absolute rounded-full bg-border transition-colors data-[state=complete]:bg-(--stepper-color) motion-reduce:transition-none',
  {
    variants: {
      orientation: {
        horizontal:
          'top-[calc(var(--stepper-indicator)/2-1px)] start-[calc(50%+var(--stepper-indicator)/2+var(--stepper-gap))] end-[calc(-50%+var(--stepper-indicator)/2+var(--stepper-gap))] h-0.5',
        vertical:
          'start-[calc(var(--stepper-indicator)/2-1px)] top-[calc(var(--stepper-indicator)+var(--spacing))] bottom-(--spacing) w-0.5',
      } satisfies Record<StepperOrientation, string>,
    },
    defaultVariants: { orientation: stepperDefaults.orientation },
  },
)

export const stepperPanelVariants = cva('min-w-0 text-sm', {
  variants: {
    orientation: {
      horizontal: 'w-full',
      vertical: 'flex-1',
    } satisfies Record<StepperOrientation, string>,
  },
  defaultVariants: { orientation: stepperDefaults.orientation },
})
