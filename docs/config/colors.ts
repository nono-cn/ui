import { themeColors } from '@nono/ui'

export const customColors = {
  custom: {
    color: 'light-dark(oklch(0.491 0.205 350), oklch(0.714 0.19 350))',
    foreground: 'light-dark(var(--neutral-50), var(--neutral-950))',
  },
}

export const exampleColors = [...themeColors, ...Object.keys(customColors)]

export function applyCustomColors() {
  const style = document.createElement('style')
  style.dataset.customColors = ''
  style.textContent = `:root,\n[data-color-scheme] {\n${Object.entries(customColors)
    .map(
      ([name, { color, foreground }]) =>
        `  --${name}: ${color};\n  --${name}-foreground: ${foreground};`,
    )
    .join('\n')}\n}`
  document.querySelector('style[data-custom-colors]')?.remove()
  document.head.append(style)
}
