import { reactive, ref, watch } from 'vue'

export const neutralColors = ['neutral', 'slate', 'gray', 'zinc', 'stone'] as const

export type NeutralColor = (typeof neutralColors)[number]

export const radii = ['0', '0.25', '0.5', '0.75', '1'] as const

export type DocsRadius = (typeof radii)[number]

const defaultRadius: DocsRadius = '0.5'

export const spacings = ['0.2', '0.225', '0.25', '0.275', '0.3'] as const

export type DocsSpacing = (typeof spacings)[number]

const defaultSpacing: DocsSpacing = '0.25'

function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    return
  }
}

const savedDark = read('nono-ui-dark')

export const dark = ref(
  savedDark ? savedDark === 'true' : matchMedia('(prefers-color-scheme: dark)').matches,
)

export const neutral = ref<NeutralColor>(
  neutralColors.find((color) => color === read('nono-ui-neutral')) ?? 'neutral',
)

export const radius = ref<DocsRadius>(
  radii.find((value) => value === read('nono-ui-radius')) ?? defaultRadius,
)

watch(
  dark,
  (value) => {
    document.documentElement.dataset.colorScheme = value ? 'dark' : 'light'
    write('nono-ui-dark', String(value))
  },
  { immediate: true },
)

watch(
  neutral,
  (value) => {
    if (value === 'neutral') delete document.documentElement.dataset.neutral
    else document.documentElement.dataset.neutral = value
    write('nono-ui-neutral', value)
  },
  { immediate: true },
)

export const spacing = ref<DocsSpacing>(
  spacings.find((value) => value === read('nono-ui-spacing')) ?? defaultSpacing,
)

watch(
  radius,
  (value) => {
    if (value === defaultRadius) document.documentElement.style.removeProperty('--radius')
    else document.documentElement.style.setProperty('--radius', `${value}rem`)
    write('nono-ui-radius', value)
  },
  { immediate: true },
)

watch(
  spacing,
  (value) => {
    if (value === defaultSpacing) document.documentElement.style.removeProperty('--spacing')
    else document.documentElement.style.setProperty('--spacing', `${value}rem`)
    write('nono-ui-spacing', value)
  },
  { immediate: true },
)

export const fonts = {
  Inter: 'Inter, ui-sans-serif, system-ui, sans-serif',
  System: 'system-ui, sans-serif',
  Serif: 'ui-serif, Georgia, serif',
  Mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
} as const

export type DocsFont = keyof typeof fonts

export interface DocsTypography {
  body: DocsFont
  heading: DocsFont | 'Inherit'
  code: DocsFont | 'Inherit'
  size: number
  spacing: number
  height: number
  uppercase: boolean
  normal: number
  medium: number
  semibold: number
  bold: number
}

export const defaultTypography: DocsTypography = {
  body: 'Mono',
  heading: 'Inherit',
  code: 'Inherit',
  size: 16,
  spacing: 0,
  height: 1.5,
  uppercase: false,
  normal: 400,
  medium: 500,
  semibold: 700,
  bold: 800,
}

function readTypography(): Partial<DocsTypography> {
  try {
    const saved = JSON.parse(read('nono-ui-typography') ?? '{}')
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([key, value]) =>
          key in defaultTypography &&
          typeof value === typeof defaultTypography[key as keyof DocsTypography] &&
          (!['body', 'heading', 'code'].includes(key) ||
            (value as string) in fonts ||
            (key !== 'body' && value === 'Inherit')),
      ),
    )
  } catch {
    return {}
  }
}

export const typography = reactive<DocsTypography>({ ...defaultTypography, ...readTypography() })

export function resetTypography() {
  Object.assign(typography, defaultTypography)
}

function setToken(name: string, value: string, defaultValue: string) {
  if (value === defaultValue) document.documentElement.style.removeProperty(name)
  else document.documentElement.style.setProperty(name, value)
}

function tokens(value: DocsTypography): Record<string, string> {
  const font = (name: DocsFont | 'Inherit') =>
    name === 'Inherit' ? 'var(--font-body)' : fonts[name]

  return {
    '--font-body': fonts[value.body],
    '--font-heading': font(value.heading),
    '--font-code': font(value.code),
    '--font-size': String(value.size),
    '--letter-spacing': `${value.spacing}em`,
    '--line-height': String(value.height),
    '--heading-transform': value.uppercase ? 'uppercase' : 'none',
    '--weight-normal': String(value.normal),
    '--weight-medium': String(value.medium),
    '--weight-semibold': String(value.semibold),
    '--weight-bold': String(value.bold),
  }
}

watch(
  typography,
  (value) => {
    const defaults = tokens(defaultTypography)
    for (const [name, token] of Object.entries(tokens(value))) {
      setToken(name, token, defaults[name]!)
    }
    write('nono-ui-typography', JSON.stringify(value))
  },
  { deep: true, immediate: true },
)
