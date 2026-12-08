import { describe, expect, it } from 'vitest'
import { commands, page } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, h, type Component, type VNodeChild } from 'vue'
import { describeChanges, type ShowcaseBox } from '@test/showcase/changedRows'
import { forceStates } from '@test/showcase/forceStates'
import { browserWindow, defaultViewport, viewports } from '@test/setup/viewports'
import '@test/showcase/showcase.css'

type Stories = Record<string, () => VNodeChild> | Component

interface ShowcaseOptions {
  stories: Stories
  mobile?: boolean
}

const themes = [
  { text: 'light', dark: false },
  { text: 'dark', dark: true },
]

function showcaseBoxes(gallery: HTMLElement) {
  const origin = gallery.getBoundingClientRect()
  const box = (element: HTMLElement, title: string, parts: ShowcaseBox[] = []): ShowcaseBox => {
    const rect = element.getBoundingClientRect()

    return {
      title,
      top: Math.floor(rect.top - origin.top),
      bottom: Math.ceil(rect.bottom - origin.top),
      left: Math.floor(rect.left - origin.left),
      right: Math.ceil(rect.right - origin.left),
      parts,
    }
  }

  return [...gallery.querySelectorAll<HTMLElement>('[data-showcase-row]')].map((row) =>
    box(
      row,
      row.dataset.showcaseRow!,
      [...row.querySelectorAll<HTMLElement>('[data-showcase-part]')].map((part) =>
        box(part, part.dataset.showcasePart!),
      ),
    ),
  )
}

const isComponent = (stories: Stories): stories is Component =>
  typeof stories === 'function' || 'setup' in stories || 'render' in stories

async function mountGallery(stories: Stories) {
  const Gallery = defineComponent(() => () => {
    if (isComponent(stories)) return <main data-showcase>{h(stories)}</main>

    return (
      <main data-showcase>
        {Object.entries(stories).map(([title, story]) => (
          <section data-showcase-row={title}>
            <h3>{title}</h3>
            {story()}
          </section>
        ))}
      </main>
    )
  })
  const screen = await render(Gallery)

  return screen.container.querySelector<HTMLElement>('[data-showcase]')!
}

export function showcase({ stories, mobile = false }: ShowcaseOptions) {
  const sizes = mobile ? [viewports.desktop, viewports.mobile] : [viewports[defaultViewport]]
  const matrix = themes.flatMap((theme) => sizes.map((viewport) => ({ theme, viewport })))

  describe('Showcase', () => {
    it.each(matrix)(
      'matches its reference screenshot in $theme.text theme on $viewport.text',
      async ({ theme, viewport }) => {
        await page.viewport(viewport.width, viewport.height)
        document.documentElement.dataset.colorScheme = theme.dark ? 'dark' : 'light'

        try {
          const gallery = await mountGallery(stories)
          await document.fonts.ready

          const height = Math.ceil(gallery.getBoundingClientRect().bottom + window.scrollY)
          await commands.setWindowSize(
            Math.max(browserWindow.width, viewport.width),
            Math.max(browserWindow.height, height),
          )
          await page.viewport(viewport.width, Math.max(viewport.height, height))
          forceStates()

          try {
            await expect
              .element(page.elementLocator(gallery))
              .toMatchScreenshot(`${theme.text}-${viewport.text}`)
          } catch (error) {
            await describeChanges(error, showcaseBoxes(gallery))
            throw error
          }
        } finally {
          document.documentElement.classList.remove('dark')
          await commands.setWindowSize(browserWindow.width, browserWindow.height)
          const { width, height } = viewports[defaultViewport]
          await page.viewport(width, height)
        }
      },
    )
  })
}
