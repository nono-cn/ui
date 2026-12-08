import { themeColors } from '@nono/ui'

interface CustomColor {
  color: string
  foreground: string
  text?: string
}

export const customColors: Record<string, CustomColor> = {
  custom: {
    color: 'oklch(0.564 0.235 350)',
    foreground: 'var(--neutral-50)',
    text: 'light-dark(oklch(0.496 0.207 350), oklch(0.674 0.249 350))',
  },
}

export const exampleColors = [...themeColors, ...Object.keys(customColors)]

function declarations([name, { color, foreground, text }]: [string, CustomColor]) {
  return [
    `  --${name}: ${color};`,
    `  --${name}-foreground: ${foreground};`,
    ...(text ? [`  --${name}-text: ${text};`] : []),
  ].join('\n')
}

export function applyCustomColors() {
  const style = document.createElement('style')
  style.dataset.customColors = ''
  style.textContent = `:root,\n[data-color-scheme] {\n${Object.entries(customColors)
    .map(declarations)
    .join('\n')}\n}`
  document.querySelector('style[data-custom-colors]')?.remove()
  document.head.append(style)
}
