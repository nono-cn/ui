import { expect } from 'vitest'

// Read on the element itself: a child of a textarea is not rendered, so its computed color is empty.
const colorOf = (element: Element, variable: string) => {
  const { style } = element as HTMLElement
  const previous = style.color
  style.color = `var(${variable})`
  const { color } = getComputedStyle(element)
  style.color = previous
  return color
}

export const expectFill = (root: Element, prefix: string, token: string) => {
  expect(colorOf(root, `--${prefix}-color`)).toBe(colorOf(root, `--${token}`))
}

export const expectTokens = (root: Element, prefix: string, token: string) => {
  for (const suffix of ['', '-foreground', '-text']) {
    expect(colorOf(root, `--${prefix}-color${suffix}`)).toBe(colorOf(root, `--${token}${suffix}`))
  }
}

export const customTokens = {
  '--custom': 'rgb(10, 20, 30)',
  '--custom-foreground': 'rgb(40, 50, 60)',
  '--custom-text': 'rgb(70, 80, 90)',
}
