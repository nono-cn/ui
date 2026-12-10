export type CssVariables = Record<`--${string}`, string>

const paletteToken = /^[a-z][\w-]*$/i

export function getColorToken(color: string | undefined, defaultColor: string): string {
  const value = color?.trim() ?? ''
  return paletteToken.test(value) ? value : defaultColor
}

export function getColorVariables(
  color: string | undefined,
  prefix: string,
  defaultColor: string,
): CssVariables {
  const token = getColorToken(color, defaultColor)

  return {
    [`--${prefix}-color`]: `var(--${token}, var(--${defaultColor}))`,
    [`--${prefix}-color-foreground`]: `var(--${token}-foreground, var(--${defaultColor}-foreground))`,
    [`--${prefix}-color-text`]: `var(--${token}-text, var(--${token}, var(--${defaultColor}-text)))`,
  }
}

export function oneOf<T extends string>(
  value: unknown,
  options: readonly T[],
  fallback: NoInfer<T>,
): T {
  return options.includes(value as T) ? (value as T) : fallback
}
