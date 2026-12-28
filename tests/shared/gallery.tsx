import { afterEach, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { page, userEvent } from 'vitest/browser'
import type { Component, FunctionalComponent } from 'vue'
import { browserWindow } from '@test/setup/viewports'
import { one } from '@test/shared/dom'
import { forceStates } from '@test/shared/states'

export const galleryColors = [
  'primary',
  'neutral',
  'info',
  'success',
  'warning',
  'error',
  'custom',
] as const

const customColor = 'oklch(0.564 0.235 350)'

export const Gallery: FunctionalComponent = (_, { slots }) => (
  <div
    data-testid="gallery"
    style={{ '--custom': customColor }}
    class="flex w-fit flex-col gap-4 bg-background p-4"
  >
    {slots.default?.()}
  </div>
)

export const Row: FunctionalComponent<{ title?: string }> = (props, { slots }) => (
  <div class="flex items-center gap-3">
    <span class="w-24 shrink-0 text-xs">{props.title}</span>
    {slots.default?.()}
  </div>
)

export const Section: FunctionalComponent<{ title: string }> = ({ title }, { slots }) => (
  <div class="flex flex-col gap-4">
    <span class="border-b pb-1 text-sm font-medium">{title}</span>
    {slots.default?.()}
  </div>
)
Section.props = ['title']

export const Cell: FunctionalComponent<{ wide?: boolean }> = ({ wide }, { slots }) => (
  <div class={[wide ? 'w-36' : 'w-24', 'shrink-0']}>{slots.default?.()}</div>
)
Cell.props = { wide: Boolean }

export const SlotBox: FunctionalComponent<{
  wide?: boolean
  small?: boolean
  full?: boolean
  fill?: boolean
}> = ({ wide, small, full, fill }) => (
  <div
    class={[
      'flex items-center justify-center border border-dotted border-muted-foreground/60',
      wide
        ? 'h-8 w-28'
        : small
          ? 'size-3'
          : full
            ? 'h-10 w-full'
            : fill
              ? 'aspect-square h-full'
              : 'size-10',
    ]}
  >
    <span class="size-1 rounded-full bg-muted-foreground/60" />
  </div>
)
SlotBox.props = { wide: Boolean, small: Boolean, full: Boolean, fill: Boolean }

export const Header: FunctionalComponent<{ titles: readonly string[]; wide?: boolean }> = ({
  titles,
  wide,
}) => (
  <Row>
    {titles.map((title) => (
      <Cell wide={wide}>
        <span class="text-xs">{title}</span>
      </Cell>
    ))}
  </Row>
)
Header.props = { titles: Array, wide: Boolean }

export const ColorHeader: FunctionalComponent = () => (
  <Row>
    {galleryColors.map((color) => (
      <span class="w-24 shrink-0 text-xs">{color}</span>
    ))}
  </Row>
)

interface ReferenceOptions {
  width?: number
  height?: number
  // A forced element and the style that must change once its state is forced.
  forced?: { selector: string; property: 'backgroundColor' | 'boxShadow' | 'color' }
}

export function itLooksLikeItsReference(
  name: string,
  gallery: Component,
  { width = 1000, height = 1000, forced }: ReferenceOptions = {},
) {
  afterEach(() => {
    document.documentElement.removeAttribute('data-color-scheme')
  })

  it.each([
    { scheme: 'light', reference: name },
    { scheme: 'dark', reference: `${name}-dark` },
  ])('looks like its reference in $scheme mode', async ({ scheme, reference }) => {
    document.documentElement.setAttribute('data-color-scheme', scheme)
    // Vitest scales down a viewport larger than the window, and the screenshot with it.
    expect(width).toBeLessThanOrEqual(browserWindow.width)
    expect(height).toBeLessThanOrEqual(browserWindow.height)
    await page.viewport(width, height)
    await render(gallery)
    await document.fonts.ready

    await userEvent.hover(one('[data-testid="gallery"]')!, { position: { x: 1, y: 1 } })

    if (forced) {
      const value = () => getComputedStyle(one(forced.selector)!)[forced.property]
      const atRest = value()
      await forceStates()
      expect(value()).not.toBe(atRest)

      // Repainting only what changed gives curved edges slightly different pixels between runs.
      const gallery = one('[data-testid="gallery"]') as HTMLElement
      gallery.style.display = 'none'
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      gallery.style.display = ''
    }

    const bounds = one('[data-testid="gallery"]')!.getBoundingClientRect()
    expect(bounds.right).toBeLessThanOrEqual(width)
    expect(bounds.bottom).toBeLessThanOrEqual(height)

    // The default threshold (0.1) lets subtle tones, like a muted background, disappear.
    await expect
      .element(page.getByTestId('gallery'))
      .toMatchScreenshot(reference, { comparatorOptions: { threshold: 0 } })
  })
}
