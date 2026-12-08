export type CssVariables = Record<`--${string}`, string>

const paletteToken = /^[a-z][\w-]*$/i

export function getColorVariables(
  color: string | undefined,
  prefix: string,
  defaultColor: string,
): CssVariables {
  const value = color?.trim() ?? ''
  const token = paletteToken.test(value) ? value : defaultColor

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
