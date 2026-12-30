import { expect } from 'vitest'
import type { ThemeColor } from '@nono/ui'
import { one } from '@test/shared/dom'

type Styles = Partial<Record<keyof CSSStyleDeclaration & string, string>>

export const spacing = (steps: number) => `calc(var(--spacing) * ${steps})`

// Written in full: Tailwind only defines the radius and shadow variables whose name it finds in the code.
const radii = {
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  '2xl': 'var(--radius-2xl)',
  '3xl': 'var(--radius-3xl)',
  '4xl': 'var(--radius-4xl)',
  full: 'var(--radius-full)',
}

export const radius = (size: keyof typeof radii) => radii[size]

const shadows = {
  xs: 'var(--shadow-xs)',
  sm: 'var(--shadow-sm)',
  md: 'var(--shadow-md)',
  lg: 'var(--shadow-lg)',
}

export const shadow = (size: keyof typeof shadows) => shadows[size]

export const text = (size: 'xs' | 'sm' | 'base' | 'lg' | 'xl') => `var(--text-${size})`

export const weight = (name: 'normal' | 'medium' | 'semibold' | 'bold') => `var(--weight-${name})`

export const leading = (name: 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose') =>
  `var(--leading-${name})`

export const font = (name: 'body' | 'heading' | 'code') => `var(--font-${name})`

export const headingTransform = 'var(--heading-transform)'

type ColorName =
  | 'background'
  | 'foreground'
  | 'card'
  | 'card-foreground'
  | 'popover'
  | 'popover-foreground'
  | 'muted'
  | 'muted-foreground'
  | 'accent'
  | 'accent-foreground'
  | 'overlay'
  | 'border'
  | 'input'
  | 'ring'
  | ThemeColor
  | `${ThemeColor}-foreground`

// Only the theme's colors: a component's own is written as it is, var(--button-color).
export const color = (name: ColorName) => `var(--${name})`

export const alpha = (variable: string, percentage: number) =>
  `color-mix(in oklab, var(${variable}) ${percentage}%, transparent)`

const cssName = (property: string) =>
  property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

function read(element: Element, properties: string[], pseudo?: string) {
  const style = getComputedStyle(element, pseudo)
  return Object.fromEntries(
    properties.map((property) => [
      property,
      // Tailwind fills the shadows a node does not have with transparent ones.
      style
        .getPropertyValue(cssName(property))
        .replace(/rgba\(0, 0, 0, 0\)( 0px){4}(, )?/g, '')
        .replace(/, $/, ''),
    ]),
  )
}

function applyInline(element: HTMLElement, styles: Styles) {
  const own = element.getAttribute('style')
  for (const [property, value] of Object.entries(styles)) {
    element.style.setProperty(cssName(property), value, 'important')
  }
  return () => {
    if (own === null) element.removeAttribute('style')
    else element.setAttribute('style', own)
  }
}

// A pseudo-element has no style attribute.
function applyRule(selector: string, styles: Styles) {
  const sheet = document.createElement('style')
  const lines = Object.entries(styles).map(
    ([property, value]) => `${cssName(property)}: ${value} !important;`,
  )
  sheet.textContent = `${selector} { ${lines.join(' ')} }`
  document.head.append(sheet)
  return () => sheet.remove()
}

// For values toHaveStyle can't resolve, like var() or 100%: the browser resolves them on the node itself.
// The selector may end in ::before, ::after or ::placeholder.
export function expectStyle(selector: string, styles: Styles) {
  const [node, pseudo] = selector.split(/(?=::)/)
  const element = one(node!) as HTMLElement
  expect(element, selector).not.toBeNull()
  if (pseudo === '::before' || pseudo === '::after') {
    const { content } = getComputedStyle(element, pseudo)
    expect(content, `content of ${selector}`).not.toMatch(/^(none|normal|)$/)
  }
  if (pseudo === '::placeholder') {
    expect(element.getAttribute('placeholder'), `placeholder of ${node}`).toBeTruthy()
  }

  const properties = Object.keys(styles)
  const actual = read(element, properties, pseudo)

  for (const [property, value] of Object.entries(styles)) {
    expect(CSS.supports(cssName(property), value), `${property}: ${value} is valid`).toBe(true)
    expect(actual[property], `${property} has a value`).not.toBe('')
    for (const [, variable] of value.matchAll(/var\((--[\w-]+)\)/g)) {
      const defined = getComputedStyle(element).getPropertyValue(variable!)
      expect(defined, `${variable} is defined`).not.toBe('')
    }
  }

  const restore = pseudo ? applyRule(selector, styles) : applyInline(element, styles)
  const expected = read(element, properties, pseudo)
  restore()

  expect(actual, `${selector} has ${JSON.stringify(styles)}`).toEqual(expected)
}

// Puts the node in a column, which stretches it: elsewhere an inline node fits its content anyway.
export function expectFitWidth(selector: string) {
  const column = 'display: flex; flex-direction: column; width: 20rem'
  one(selector)!.parentElement!.setAttribute('style', column)
  expectStyle(selector, { width: 'fit-content' })
}

// Puts the node in a column that does not stretch it: elsewhere a block fills its container anyway.
export function expectFullWidth(selector: string) {
  const column = 'display: flex; flex-direction: column; align-items: start; width: 20rem'
  one(selector)!.parentElement!.setAttribute('style', column)
  expectStyle(selector, { width: '100%' })
}

export const boxOf = (selector: string) => {
  const element = one(selector)
  expect(element, selector).not.toBeNull()
  return element!.getBoundingClientRect()
}

// Checks that the nodes, side by side, leave the same space at both sides, and each one above and below.
export function expectCenteredRow(container: string, nodes: string[]) {
  const outer = boxOf(container)
  const boxes = nodes.map(boxOf)
  const left = Math.min(...boxes.map((box) => box.left)) - outer.left
  const right = outer.right - Math.max(...boxes.map((box) => box.right))
  expect(left, `space at the left and right in ${container}`).toBeCloseTo(right, 1)

  // Nodes stretched from top to bottom look centered anyway: one must be shorter or taller.
  const tops = boxes.map((box) => Math.abs(box.top - outer.top))
  expect(Math.max(...tops), `space above some node in ${container}`).toBeGreaterThan(0)
  boxes.forEach((box, index) => {
    const above = box.top - outer.top
    const below = outer.bottom - box.bottom
    expect(above, `space above and below ${nodes[index]}`).toBeCloseTo(below, 1)
  })
}

// Checks that both nodes take the same place on the page, whichever is in front.
export function expectCovers(selector: string, other: string) {
  const box = boxOf(selector)
  const otherBox = boxOf(other)
  for (const side of ['left', 'top', 'right', 'bottom'] as const) {
    expect(box[side], `${side} of ${selector}`).toBeCloseTo(otherBox[side], 1)
  }
}

// The element in front at the center of the node: itself, one inside it or one that hides it.
export function topmostAt(selector: string) {
  const { left, top, width, height } = boxOf(selector)
  return document.elementFromPoint(left + width / 2, top + height / 2) as HTMLElement
}

export function expectSquare(selector: string) {
  const { width, height } = boxOf(selector)
  expect(width, `width and height of ${selector}`).toBeCloseTo(height, 1)
}

// Reads the computed size: the rectangle of a node that spins is bigger than the node.
export function expectSameSize(selector: string, other: string) {
  const [size, otherSize] = [selector, other].map((name) => {
    const element = one(name)
    expect(element, name).not.toBeNull()
    return getComputedStyle(element!)
  })
  for (const side of ['width', 'height'] as const) {
    expect(parseFloat(size![side]), `${side} of ${selector}`).toBeCloseTo(
      parseFloat(otherSize![side]),
      1,
    )
  }
}
