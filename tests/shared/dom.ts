export const one = (selector: string) => document.querySelector(selector)

export const all = (selector: string) => [...document.querySelectorAll(selector)]

export const announced = () =>
  all('[aria-live="polite"]')
    .map((region) => region.textContent)
    .join('\n')

export const focused = (selector: string) => {
  const element = one(selector)
  return element !== null && document.activeElement === element
}
