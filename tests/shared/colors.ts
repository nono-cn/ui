import { expect } from 'vitest'

const colorOf = (element: Element, variable: string) => {
  const probe = document.createElement('span')
  probe.style.color = `var(${variable})`
  element.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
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
