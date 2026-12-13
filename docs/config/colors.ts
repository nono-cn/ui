import { themeColors } from '@nono/ui'

export const customColors: Record<string, string> = {
  custom: 'oklch(0.564 0.235 350)',
}

export const exampleColors = [...themeColors, ...Object.keys(customColors)]

export function applyCustomColors() {
  const style = document.createElement('style')
  style.dataset.customColors = ''
  style.textContent = `:root,\n[data-color-scheme] {\n${Object.entries(customColors)
    .map(([name, color]) => `  --${name}: ${color};`)
    .join('\n')}\n}`
  document.querySelector('style[data-custom-colors]')?.remove()
  document.head.append(style)
}
