import {
  Separator,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  themeColors,
  type SeparatorPosition,
  type SeparatorSize,
  type SeparatorType,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const vertical = { orientation: 'vertical' }

const typeExpected: Record<SeparatorType, string[]> = {
  solid: ['solid line (border-solid)'],
  dashed: ['dashed line (border-dashed)'],
  dotted: ['dotted line (border-dotted)'],
}

const sizeExpected: Record<SeparatorSize, string[]> = {
  xs: ['1px line (h-px, border-t)'],
  sm: ['2px line (h-[2px], border-t-[2px])'],
  md: ['3px line (h-[3px], border-t-[3px])'],
  lg: ['4px line (h-[4px], border-t-[4px])'],
  xl: ['5px line (h-[5px], border-t-[5px])'],
}

const verticalSizeExpected: Record<SeparatorSize, string[]> = {
  xs: ['1px line (w-px, border-l)'],
  sm: ['2px line (w-[2px], border-l-[2px])'],
  md: ['3px line (w-[3px], border-l-[3px])'],
  lg: ['4px line (w-[4px], border-l-[4px])'],
  xl: ['5px line (w-[5px], border-l-[5px])'],
}

const positionExpected: Record<SeparatorPosition, string[]> = {
  left: ['label at the start of the line (justify-start)'],
  center: ['label in the middle of the line (justify-center)'],
  right: ['label at the end of the line (justify-end)'],
}

export default defineShowcases(Separator, [
  // Default
  [
    'default',
    {},
    [
      'horizontal, full width (w-full)',
      'line in the border color (border-border), no color variables',
      'solid type',
      'sm size',
      'decorative, skipped by screen readers (role="none")',
      'no label',
    ],
  ],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { color } },
    [`line in the ${color} text shade (--${color}-text)`],
  ]),
  [
    'with color custom token',
    { props: { color: 'custom' } },
    [
      'line in your own token (--custom-text, derived from --custom when not set)',
      'neutral where the token is not defined',
    ],
  ],
  ['with color not a token', { props: { color: '#db2777' } }, ['falls back to the border color']],
  // Type
  ...separatorTypes.map((type): Showcase => [
    `with type ${type}`,
    { props: { type, size: 'md' } },
    typeExpected[type],
  ]),
  ['with type unknown', { props: { type: 'double', size: 'md' } }, ['falls back to solid']],
  // Size
  ...separatorSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { size } },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { size: 'xxl' } }, ['falls back to sm']],
  // Orientation
  [
    'with orientation vertical',
    { props: vertical },
    [
      'full height of its row (h-full, self-stretch), top to bottom (flex-col)',
      'marked vertical (data-orientation="vertical")',
    ],
  ],
  ...separatorSizes.map((size): Showcase => [
    `with orientation vertical and size ${size}`,
    { props: { ...vertical, size } },
    verticalSizeExpected[size],
  ]),
  [
    'with orientation unknown',
    { props: { orientation: 'diagonal' } },
    ['falls back to horizontal'],
  ],
  // Decorative
  [
    'with decorative false',
    { props: { decorative: false } },
    [
      'passed to ui-sdk',
      'announced as a separator (role="separator")',
      'with its orientation (aria-orientation="horizontal")',
    ],
  ],
  // Label
  [
    'with label',
    { props: { label: 'or' } },
    ['label over the line, on the background (bg-background)', 'small muted text (text-sm)'],
  ],
  ['with label empty', { props: { label: '' } }, ['no label']],
  // Position
  ...separatorPositions.map((position): Showcase => [
    `with position ${position}`,
    { props: { label: 'or', position } },
    positionExpected[position],
  ]),
  ['with position unknown', { props: { label: 'or', position: 'top' } }, ['falls back to center']],
  // Slots
  ['with default slot', { slots: { default: slot('default') } }, ['slot content in the label']],
  [
    'with default slot (label prop is ignored)',
    { props: { label: 'or' }, slots: { default: slot('default') } },
    ['slot content in the label'],
  ],
])
