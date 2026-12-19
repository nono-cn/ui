import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { createMemoryHistory, createRouter, type Router } from 'vue-router'
import { buttonSizes, buttonVariantNames, iconAttrsExclude, Link, themeColors } from '@nono/ui'
import { reactivityTests } from '@test/shared/reactivity'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const label = 'Docs'
const to = '/docs'
const href = 'https://ui-sdk.dev'
const icon = 'heart'
const trailingIcon = 'chevronRight'
const complete = { label, to, icon, trailingIcon } as const

const viewLink = (props: Record<string, unknown> = {}) => <Link {...complete} {...props} />

const viewDisabledLink = (props: Record<string, unknown> = {}) =>
  viewLink({ disabled: true, ...props })

const keptWhenDisabled = ['data-disabled', 'aria-disabled', 'tabindex']

const empty = { render: () => null }

async function routerAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: empty },
      {
        path: '/docs',
        name: 'docs',
        component: empty,
        children: [{ path: 'link', name: 'docs-link', component: empty }],
      },
    ],
  })
  await router.push(path)
  await router.isReady()
  return router
}

const renderRouted = (router: Router, props: Record<string, unknown>) =>
  render(Link, { props: { label, ...props }, global: { plugins: [router] } })

const link = () => page.getByRole('link', { name: label })

let prevented: boolean | undefined

const stopNavigation = (event: MouseEvent) => {
  prevented = event.defaultPrevented
  event.preventDefault()
}

describe('Link', () => {
  describe('showcases', () => {
    snapshotShowcases(Link, [
      // Default
      ['every link', { props: { label } }],
      // Label
      ['with label', { props: { label } }],
      ['with label empty', { props: { to } }],
      // To
      ['with to', { props: { label, to } }],
      ['with to object', { props: { label, to: { name: 'docs' } } }],
      // Href
      ['with href', { props: { label, href } }],
      ['with href and to', { props: { label, href, to } }],
      // Disabled
      ['with disabled', { props: { label, to, disabled: true } }],
      // Variant
      ['without variant', { props: complete }],
      ...buttonVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, variant: 'ghost' } }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { label, to, color } },
      ]),
      ['with color custom token', { props: { label, to, color: 'custom' } }],
      ['with color not a token', { props: { label, to, color: '#db2777' } }],
      // Color and variant
      [
        'with color error and variant solid',
        { props: { label, to, color: 'error', variant: 'solid' } },
      ],
      // Size
      ...buttonSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, variant: 'solid', size } },
      ]),
      ['with size unknown', { props: { ...complete, variant: 'solid', size: 'xxl' } }],
      ['with size xl without variant', { props: { ...complete, size: 'xl' } }],
      // Size and square
      ...buttonSizes.map((size): Showcase => [
        `with size ${size} and square`,
        { props: { to, icon, variant: 'solid', size } },
      ]),
      // Icon
      ['with icon', { props: { label, to, icon } }],
      ['with icon only', { props: { to, icon, variant: 'solid' } }],
      // TrailingIcon
      ['with trailingIcon', { props: { label, to, trailingIcon } }],
      ['with trailingIcon only', { props: { to, trailingIcon, variant: 'solid' } }],
      // Block
      ['with block', { props: { label, to, variant: 'solid', block: true } }],
      ['with block without variant', { props: { label, to, block: true } }],
      // Square
      ['with square', { props: { label: 'A', to, variant: 'solid', square: true } }],
      ['without square', { props: { to, icon, variant: 'solid', square: false } }],
      // Slots
      [
        'with default slot',
        { props: { to, icon, trailingIcon }, slots: { default: slot('default') } },
      ],
      [
        'with leading slot',
        { props: { label, to, trailingIcon }, slots: { leading: slotDot('leading') } },
      ],
      [
        'with trailing slot',
        { props: { label, to, icon }, slots: { trailing: slotDot('trailing') } },
      ],
    ])
  })

  describe('behaviors', () => {
    beforeEach(() => {
      prevented = undefined
      window.addEventListener('click', stopNavigation)
    })

    afterEach(() => {
      window.removeEventListener('click', stopNavigation)
    })

    uiTests({
      name: 'link',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewLink,
      kept: { root: ['href'], icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })
    uiTests({
      name: 'link',
      nodes: ['root'],
      render: viewDisabledLink,
      kept: { root: ['href', ...keptWhenDisabled] },
    })
    attrsTests({ name: 'link', render: viewLink })
    attrsTests({ name: 'link', render: viewDisabledLink, kept: keptWhenDisabled })
    reactivityTests({
      render: viewLink,
      changes: {
        to: ['/docs', '/guide'],
        href: ['https://ui-sdk.dev', 'https://vuejs.org'],
        disabled: [true, false],
      },
    })

    it('navigates through the router to to', async () => {
      const router = await routerAt('/')
      await renderRouted(router, { to })

      await userEvent.click(link())

      await expect.poll(() => router.currentRoute.value.path).toBe('/docs')
      expect(prevented).toBe(true)
    })

    it('takes its href from the router for a route location', async () => {
      const router = await routerAt('/')
      await renderRouted(router, { to: { name: 'docs-link' } })

      expect(link().element().getAttribute('href')).toBe('/docs/link')
    })

    it('replaces the history entry with replace', async () => {
      const router = await routerAt('/')
      const replace = vi.spyOn(router, 'replace')
      const push = vi.spyOn(router, 'push')
      await renderRouted(router, { to, replace: true })

      await userEvent.click(link())

      expect(replace).toHaveBeenCalledExactlyOnceWith(to)
      expect(push).not.toHaveBeenCalled()
    })

    it('sets data-active while its route matches', async () => {
      const router = await routerAt('/docs/link')
      await renderRouted(router, { to })

      expect(link().element().hasAttribute('data-active')).toBe(true)
    })

    it('sets data-active only on an exact match with exact', async () => {
      const router = await routerAt('/docs/link')
      await renderRouted(router, { to, exact: true })

      expect(link().element().hasAttribute('data-active')).toBe(false)

      await router.push('/docs')

      await expect.poll(() => link().element().hasAttribute('data-active')).toBe(true)
    })

    it('skips the router with href', async () => {
      const router = await routerAt('/')
      await renderRouted(router, { to, href: '/elsewhere' })

      await userEvent.click(link())

      expect(link().element().getAttribute('href')).toBe('/elsewhere')
      expect(prevented).toBe(false)
      expect(router.currentRoute.value.path).toBe('/')
    })

    it('skips the router with external', async () => {
      const router = await routerAt('/')
      await renderRouted(router, { to, external: true })

      await userEvent.click(link())

      expect(prevented).toBe(false)
      expect(router.currentRoute.value.path).toBe('/')
    })

    it.each(['https://ui-sdk.dev', 'mailto:hello@ui-sdk.dev', '//ui-sdk.dev'])(
      'skips the router for a to with a protocol or //: %s',
      async (url) => {
        const router = await routerAt('/')
        await renderRouted(router, { to: url })

        await userEvent.click(link())

        expect(link().element().getAttribute('href')).toBe(url)
        expect(prevented).toBe(false)
        expect(router.currentRoute.value.path).toBe('/')
      },
    )

    it('does not navigate while disabled', async () => {
      const router = await routerAt('/')
      await renderRouted(router, { to, disabled: true })

      await userEvent.click(link(), { force: true })

      expect(prevented).toBe(true)
      expect(router.currentRoute.value.path).toBe('/')
    })
  })
})
