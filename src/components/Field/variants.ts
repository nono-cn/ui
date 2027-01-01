import { cva } from 'class-variance-authority'
import { fieldDefaults, fieldSizes } from '@/components/Field/constants'
import type {
  FieldIndicator,
  FieldOrientation,
  FieldSize,
  FieldVariant,
} from '@/components/Field/types'

const textSizes = {
  xs: 'text-xs',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-sm',
  xl: 'text-base',
} satisfies Record<FieldSize, string>

const blankSizes = {
  xs: '',
  sm: '',
  md: '',
  lg: '',
  xl: '',
} satisfies Record<FieldSize, string>

const layouts = {
  variant: {
    list: '',
    card: '',
  } satisfies Record<FieldVariant, string>,
  orientation: {
    vertical: '',
    horizontal: '',
  } satisfies Record<FieldOrientation, string>,
  indicator: {
    start: '',
    end: '',
  } satisfies Record<FieldIndicator, string>,
}

const layoutDefaults = {
  variant: fieldDefaults.variant,
  orientation: fieldDefaults.orientation,
  indicator: fieldDefaults.indicator,
}

const horizontal = (classes: Record<FieldIndicator, string>) => [
  { orientation: 'horizontal' as const, indicator: 'start' as const, class: classes.start },
  { orientation: 'horizontal' as const, indicator: 'end' as const, class: classes.end },
]

const only = <Variant extends FieldVariant, Rule extends object>(variant: Variant, rules: Rule[]) =>
  rules.map((rule) => ({ ...rule, variant }))

const columns = horizontal({
  start: 'grid-cols-[auto_1fr] items-center gap-x-2',
  end: 'grid-cols-[1fr_auto] items-center gap-x-2',
})

const textColumn = horizontal({ start: 'col-start-2', end: 'col-start-1' })

export const fieldVariants = cva('group/field grid w-full gap-1.5', {
  variants: layouts,
  compoundVariants: only('list', columns),
  defaultVariants: layoutDefaults,
})

// In a list it has no box, so what it holds sits in the grid of the root, next to the errors.
export const fieldBodyVariants = cva('', {
  variants: {
    ...layouts,
    variant: {
      list: 'contents',
      card: [
        'relative grid cursor-pointer gap-1.5 rounded-lg border border-border',
        'transition-[background-color,border-color]',
        'not-has-[>*>:is([data-checked],[data-indeterminate],[data-disabled],[data-readonly])]:hover:bg-muted/50',
        'has-[>*>:is([data-checked],[data-indeterminate])]:bg-(--field-color)/10',
        'group-not-data-invalid/field:has-[>*>:is([data-checked],[data-indeterminate])]:border-(--field-color-text)',
        'group-data-invalid/field:border-error',
        'not-has-[>*>[data-disabled]]:has-[>*>[data-readonly]]:cursor-default has-[>*>[data-disabled]]:cursor-not-allowed',
        // Over the ::before of the label, so they keep their own press.
        '[&>:not([data-ui=field-container])_:is(a,button)]:relative',
      ],
    } satisfies Record<FieldVariant, string | string[]>,
    size: blankSizes,
  },
  compoundVariants: [
    ...only('card', columns),
    { variant: 'card', size: 'xs', class: 'p-2.5' },
    { variant: 'card', size: 'sm', class: 'p-3' },
    { variant: 'card', size: 'md', class: 'p-3.5' },
    { variant: 'card', size: 'lg', class: 'p-4' },
    { variant: 'card', size: 'xl', class: 'p-4.5' },
  ],
  defaultVariants: { ...layoutDefaults, size: fieldDefaults.size },
})

export const fieldHeaderVariants = cva('flex items-center gap-2', {
  variants: layouts,
  compoundVariants: textColumn,
  defaultVariants: layoutDefaults,
})

export const fieldLabelVariants = cva(
  'flex items-center gap-2 font-semibold text-foreground select-none',
  {
    variants: {
      ...layouts,
      variant: {
        list: '',
        // The ::before covers the card, so a press anywhere on it reaches the control.
        card: 'cursor-[inherit] before:absolute before:-inset-px',
      } satisfies Record<FieldVariant, string>,
      size: textSizes,
    },
    // The ::before covers the space up to the control, so a press there reaches it too.
    compoundVariants: only(
      'list',
      horizontal({
        start: 'relative flex-1 before:absolute before:inset-y-0 before:end-full before:w-2',
        end: 'relative flex-1 before:absolute before:inset-y-0 before:start-full before:w-2',
      }),
    ),
    defaultVariants: { ...layoutDefaults, size: fieldDefaults.size },
  },
)

export const fieldHintVariants = cva('ms-auto text-muted-foreground', {
  variants: { size: textSizes },
  defaultVariants: { size: fieldDefaults.size },
})

export const fieldDescriptionVariants = cva('text-muted-foreground', {
  variants: { ...layouts, size: textSizes },
  compoundVariants: textColumn,
  defaultVariants: { ...layoutDefaults, size: fieldDefaults.size },
})

export const fieldContainerVariants = cva('relative', {
  variants: {
    ...layouts,
    variant: {
      list: '',
      // Its empty space lets the press through to the ::before of the label.
      card: 'pointer-events-none *:pointer-events-auto',
    } satisfies Record<FieldVariant, string>,
    size: blankSizes,
  },
  compoundVariants: [
    ...horizontal({
      start: 'col-start-1 row-start-1 flex min-h-lh items-center self-start',
      end: 'col-start-2 row-start-1 flex min-h-lh items-center self-start',
    }),
    // The text size of the label, so that min-h-lh is as tall as its first line.
    ...fieldSizes.map((size) => ({
      orientation: 'horizontal' as const,
      size,
      class: textSizes[size],
    })),
  ],
  defaultVariants: { ...layoutDefaults, size: fieldDefaults.size },
})

export const fieldErrorVariants = cva('text-error empty:hidden', {
  variants: { ...layouts, size: textSizes },
  compoundVariants: only('list', textColumn),
  defaultVariants: { ...layoutDefaults, size: fieldDefaults.size },
})
