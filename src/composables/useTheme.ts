export type CssVariables = Record<`--${string}`, string>

const paletteToken = /^[a-z][\w-]*$/i

export function getColorToken(color: string | undefined, defaultColor: string): string {
  const value = color?.trim() ?? ''
  return paletteToken.test(value) ? value : defaultColor
}

// Same derivation as the theme colors in styles/tokens.css: keep both in sync.
function deriveForeground(fill: string): string {
  return `oklch(from ${fill} clamp(0.145, (0.6 - l) * 1000, 0.985) 0 0)`
}

function deriveText(fill: string): string {
  return `light-dark(oklch(from ${fill} min(l, 0.44) min(c, 0.2) h), oklch(from ${fill} max(l, 0.74) min(c, 0.2) h))`
}

export function getColorVariables(
  color: string | undefined,
  prefix: string,
  defaultColor: string,
): CssVariables {
  const token = getColorToken(color, defaultColor)
  const fill = `var(--${prefix}-color)`

  return {
    [`--${prefix}-color`]: `var(--${token}, var(--${defaultColor}))`,
    [`--${prefix}-color-foreground`]: `var(--${token}-foreground, ${deriveForeground(fill)})`,
    [`--${prefix}-color-text`]: `var(--${token}-text, ${deriveText(fill)})`,
  }
}

export function oneOf<T extends string>(
  value: unknown,
  options: readonly T[],
  fallback: NoInfer<T>,
): T {
  return options.includes(value as T) ? (value as T) : fallback
}
