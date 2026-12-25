import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { defineComponent } from 'vue'
import {
  Avatar,
  AvatarGroup,
  avatarImageAttrsExclude,
  iconAttrsExclude,
  type AvatarProps,
} from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="avatar-root"]'
const IMAGE = '[data-ui="avatar-image"]'
const FALLBACK = '[data-ui="avatar-fallback"]'
const TEXT = '[data-ui="avatar-text"]'
const ICON = '[data-ui="avatar-icon"]'

const BROKEN_IMAGE = 'data:image/png;base64,broken'

let images = 0

// A new image each time: a cached one may be loaded from the start and never report loading.
const newImage = () =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" id="image-${images++}" width="10" height="10"/>`,
  )}`

// An image whose load event nobody hears stays loading.
const holdLoad = (event: Event) => event.stopImmediatePropagation()

const status = () => one(ROOT)!.getAttribute('data-loading-status')

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

const viewIconAvatar = (props: Record<string, unknown> = {}) => <Avatar {...props} />

const viewAvatar = (props: Record<string, unknown> = {}) => <Avatar text="AL" {...props} />

const viewImageAvatar = (props: Record<string, unknown> = {}) =>
  viewAvatar({ image: BROKEN_IMAGE, ...props })

describe('Avatar', () => {
  describe('Ui', () => {
    uiTests({
      name: 'avatar',
      nodes: ['root', 'image', 'fallback', 'text'],
      render: viewImageAvatar,
      kept: { image: avatarImageAttrsExclude },
    })

    uiTests({
      name: 'avatar',
      nodes: ['icon'],
      render: viewIconAvatar,
      kept: { icon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'avatar', render: viewImageAvatar })
  })

  describe('Base', () => {
    describe('every avatar', () => {
      beforeEach(async () => {
        await render(Avatar)
      })

      it('it is marked with the status of its image', () => {
        expect(one(ROOT)).toHaveAttribute('data-loading-status')
      })

      it('its content cannot be selected', () => {
        expect(getComputedStyle(one(ROOT)!).userSelect).toBe('none')
      })

      it('it is a positioning context for its image while hidden', () => {
        expect(getComputedStyle(one(ROOT)!).position).toBe('relative')
      })
    })
  })

  describe('Prop image', () => {
    describe('with image', () => {
      let image: string

      beforeEach(async () => {
        image = newImage()
        await render(Avatar, { props: { image, text: 'AL' } })
      })

      it('the image shows it, with an empty alt', () => {
        expect(one(IMAGE)).toHaveAttribute('src', image)
        expect(one(IMAGE)).toHaveAttribute('alt', '')
      })

      it('there is no fallback', async () => {
        await expect.poll(() => one(FALLBACK)).toBeNull()
      })

      it('it is marked as loaded', async () => {
        await expect.poll(status).toBe('loaded')
      })
    })

    describe('with image loading', () => {
      beforeEach(async () => {
        document.addEventListener('load', holdLoad, true)
        await render(Avatar, { props: { image: newImage(), text: 'AL' } })
      })

      afterEach(() => {
        document.removeEventListener('load', holdLoad, true)
      })

      it('the image is hidden from screen readers', () => {
        expect(one(IMAGE)).toHaveAttribute('aria-hidden', 'true')
      })

      it('the image is not visible', () => {
        expect(one(IMAGE)).toHaveStyle({ opacity: '0' })
      })

      it('the fallback shows', () => {
        expect(one(FALLBACK)).toHaveTextContent('AL')
      })

      it('it is marked as loading', async () => {
        await expect.poll(status).toBe('loading')
      })
    })

    describe('with image broken', () => {
      beforeEach(async () => {
        await render(Avatar, { props: { image: BROKEN_IMAGE, text: 'AL' } })
        await expect.poll(status).toBe('error')
      })

      it('the image is hidden from screen readers', () => {
        expect(one(IMAGE)).toHaveAttribute('aria-hidden', 'true')
      })

      it('the image is not visible', () => {
        expect(one(IMAGE)).toHaveStyle({ opacity: '0' })
      })

      it('the fallback shows', () => {
        expect(one(FALLBACK)).toHaveTextContent('AL')
      })

      it('it is marked as failed', () => {
        expect(status()).toBe('error')
      })
    })

    describe('with image empty', () => {
      describe.each(['', undefined])('with image %j', (image) => {
        beforeEach(async () => {
          await render(Avatar, { props: { image, text: 'AL' } })
        })

        it('there is no image', () => {
          expect(one(IMAGE)).toBeNull()
        })

        it('the fallback shows', () => {
          expect(one(FALLBACK)).toHaveTextContent('AL')
        })

        it('it is marked as idle', () => {
          expect(status()).toBe('idle')
        })
      })
    })

    describe('with image replaced', () => {
      beforeEach(async () => {
        const { rerender } = await render(Avatar, { props: { image: newImage(), text: 'AL' } })
        await expect.poll(status).toBe('loaded')

        document.addEventListener('load', holdLoad, true)
        const image = newImage()
        await rerender({ image })
        await expect.poll(() => one(IMAGE)!.getAttribute('src')).toBe(image)
        await new Promise((resolve) => setTimeout(resolve, 100))
      })

      afterEach(() => {
        document.removeEventListener('load', holdLoad, true)
      })

      it('the image stays visible', () => {
        expect(one(IMAGE)).toHaveStyle({ opacity: '1' })
      })

      it('there is no fallback', () => {
        expect(one(FALLBACK)).toBeNull()
      })

      it('it is still marked as loaded', () => {
        expect(status()).toBe('loaded')
      })
    })

    describe('with image replaced by a broken one', () => {
      beforeEach(async () => {
        const { rerender } = await render(Avatar, { props: { image: newImage(), text: 'AL' } })
        await expect.poll(status).toBe('loaded')
        await rerender({ image: BROKEN_IMAGE })
      })

      it('the fallback shows', async () => {
        await expect.poll(() => one(FALLBACK)?.textContent).toBe('AL')
      })

      it('it is marked as failed', async () => {
        await expect.poll(status).toBe('error')
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      it.each(['AL', ' AL '])(
        'the fallback shows AL, without the spaces, with %j',
        async (text) => {
          await render(Avatar, { props: { text } })
          expect(one(FALLBACK)!.firstElementChild).toBe(one(TEXT))
          expect(one(TEXT)!.textContent).toBe('AL')
        },
      )

      it('the text is hidden from screen readers', async () => {
        await render(Avatar, { props: { text: 'AL' } })
        expect(one(TEXT)).toHaveAttribute('aria-hidden', 'true')
      })

      it('there is no icon, even with icon', async () => {
        await render(Avatar, { props: { text: 'AL', icon: 'heart' } })
        expect(one(ICON)).toBeNull()
      })
    })

    describe('with text empty', () => {
      it.each(['', '  ', undefined])(
        'the fallback shows the icon, with no text, with %j',
        async (text) => {
          await render(Avatar, { props: { text, icon: 'heart' } })
          expect(one(FALLBACK)!.firstElementChild).toBe(one(ICON))
          expect(one(TEXT)).toBeNull()
        },
      )
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      it('the fallback shows the heart icon', async () => {
        await render(Avatar, { props: { icon: 'heart' } })
        expect(one(FALLBACK)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('heart'))
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('the fallback shows the user icon with %j', async (icon) => {
        await render(viewIconAvatar({ icon }))
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('user'))
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like soft with %s', async (variant) => {
        const unknown = (await render(viewAvatar({ variant }))).container
        const soft = (await render(viewAvatar({ variant: 'soft' }))).container
        expect(unknown.innerHTML).toBe(soft.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777'])('it looks like neutral with %j', async (color) => {
        const invalid = (await render(viewAvatar({ color }))).container
        const neutral = (await render(viewAvatar({ color: 'neutral' }))).container
        expect(invalid.innerHTML).toBe(neutral.innerHTML)
      })

      it('where the theme does not define --missing, its fill is neutral', async () => {
        await render(Avatar, { props: { color: 'missing' } })
        expectFill(one(ROOT)!, 'avatar', 'neutral')
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewAvatar({ size }))).container
        const md = (await render(viewAvatar({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop delay', () => {
    describe('with delay', () => {
      it('there is no fallback until 300 milliseconds have passed', async () => {
        const start = performance.now()
        await render(Avatar, { props: { text: 'AL', delay: 300 } })
        expect(one(FALLBACK)).toBeNull()

        await expect.poll(() => one(FALLBACK), { interval: 10 }).not.toBeNull()
        expect(performance.now() - start).toBeGreaterThanOrEqual(299)
      })
    })

    describe('with delay and image', () => {
      it('the fallback never shows', async () => {
        let shown = false
        const observer = new MutationObserver(() => {
          shown ||= one(FALLBACK) !== null
        })
        observer.observe(document.body, { childList: true, subtree: true })

        await render(Avatar, { props: { image: newImage(), text: 'AL', delay: 300 } })
        await expect.poll(status).toBe('loaded')
        await new Promise((resolve) => setTimeout(resolve, 400))
        observer.disconnect()

        expect(shown).toBe(false)
      })
    })

    describe('without delay', () => {
      it.each([0, undefined])('the fallback shows from the start with %s', async (delay) => {
        await render(Avatar, { props: { text: 'AL', delay } })
        expect(one(FALLBACK)).toHaveTextContent('AL')
      })
    })
  })

  describe('Prop as', () => {
    describe('with as', () => {
      it.each([
        { as: 'div', tag: 'DIV' },
        { as: 'li', tag: 'LI' },
        { as: 'button', tag: 'BUTTON' },
        { as: Section, tag: 'SECTION' },
      ])('the root is a $tag, with the image and the fallback inside it', async ({ as, tag }) => {
        await render(viewImageAvatar({ as }))
        expect(one(ROOT)!.tagName).toBe(tag)
        expect(one(ROOT)).toContainElement(one(IMAGE) as HTMLElement)
        expect(one(ROOT)).toContainElement(one(FALLBACK) as HTMLElement)
      })
    })

    describe('without as', () => {
      it('the root is a span', async () => {
        await render(viewAvatar())
        expect(one(ROOT)!.tagName).toBe('SPAN')
      })
    })

    describe('with a pressable root', () => {
      it.each([{ as: 'button' }, { as: 'a', href: '#' }])(
        'it shows a pointer with %o',
        async (props) => {
          await render(viewAvatar(props))
          expect(getComputedStyle(one(ROOT)!).cursor).toBe('pointer')
        },
      )

      it('the background of its fallback changes smoothly', async () => {
        await render(viewAvatar({ as: 'button' }))
        expect(one(FALLBACK)).toHaveClass('transition-[background-color]')
      })

      it('its image darkens smoothly', async () => {
        await render(viewImageAvatar({ as: 'button' }))
        expect(one(IMAGE)).toHaveClass('transition-[filter]')
      })
    })

    describe('with a root that cannot be pressed', () => {
      const cases = [{ as: 'li' }, { as: 'a' }]

      it.each(cases)('it shows no pointer with %o', async (props) => {
        await render(viewAvatar(props))
        expect(getComputedStyle(one(ROOT)!).cursor).not.toBe('pointer')
      })

      it.each(cases)('its background does not change on hover with %o', async (props) => {
        await render(viewAvatar(props))
        const background = () => getComputedStyle(one(FALLBACK)!).backgroundColor
        const atRest = background()
        await userEvent.hover(one(ROOT)!, { force: true })
        expect(one(ROOT)!.matches(':hover')).toBe(true)
        expect(background()).toBe(atRest)
      })
    })

    describe('with a disabled root', () => {
      const cases = [
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#', 'aria-disabled': 'true' },
      ]

      it.each(cases)('it shows a not-allowed cursor with %o', async (props) => {
        await render(viewAvatar(props))
        expect(getComputedStyle(one(ROOT)!).cursor).toBe('not-allowed')
      })

      it.each(cases)('its background does not change on hover with %o', async (props) => {
        await render(viewAvatar(props))
        const background = () => getComputedStyle(one(FALLBACK)!).backgroundColor
        const atRest = background()
        await userEvent.hover(one(ROOT)!, { force: true })
        expect(one(ROOT)!.matches(':hover')).toBe(true)
        expect(background()).toBe(atRest)
      })
    })
  })

  describe('Emit loadingStatusChange', () => {
    const onLoadingStatusChange = vi.fn()

    const reported = () =>
      onLoadingStatusChange.mock.calls.map(([status, details]) => [status, details.reason])

    beforeEach(() => {
      onLoadingStatusChange.mockReset()
    })

    describe('an image that loads reports its load', () => {
      it('it emits loading, then loaded, each with its reason', async () => {
        await render(Avatar, { props: { image: newImage(), onLoadingStatusChange } })
        await expect.poll(reported).toEqual([
          ['loading', 'src-change'],
          ['loaded', 'image-load'],
        ])
      })
    })

    describe('a broken image reports its error', () => {
      it('it emits error, with the reason image-error', async () => {
        await render(Avatar, { props: { image: BROKEN_IMAGE, onLoadingStatusChange } })
        await expect.poll(() => reported().at(-1)).toEqual(['error', 'image-error'])
      })
    })

    describe('a removed image goes back to idle', () => {
      it('it emits idle, with the reason src-change', async () => {
        const { rerender } = await render(Avatar, {
          props: { image: newImage(), onLoadingStatusChange },
        })
        await expect.poll(status).toBe('loaded')

        await rerender({ image: '' })
        await expect.poll(() => reported().at(-1)).toEqual(['idle', 'src-change'])
      })
    })

    describe('canceling a change keeps the status', () => {
      beforeEach(async () => {
        onLoadingStatusChange.mockImplementation((next, details) => {
          if (next === 'loaded') details.cancel()
        })
        await render(Avatar, { props: { image: newImage(), text: 'AL', onLoadingStatusChange } })
        await expect.poll(() => reported().at(-1)).toEqual(['loaded', 'image-load'])
        await new Promise((resolve) => setTimeout(resolve, 100))
      })

      it('it is still marked as loading', () => {
        expect(status()).toBe('loading')
      })

      it('the fallback still shows', () => {
        expect(one(FALLBACK)).toHaveTextContent('AL')
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<AvatarProps>([{ text: 'AL' }, { text: undefined }])(
        'the slot content shows in the fallback, in place of the text and the icon, with text $text',
        async (props) => {
          await render(() => <Avatar {...props}>{{ default: () => <b>Slot</b> }}</Avatar>)
          expect(one(FALLBACK)!.children).toHaveLength(1)
          expect(one(FALLBACK)!.firstElementChild!.localName).toBe('b')
          expect(one(FALLBACK)).toHaveTextContent(/^Slot$/)
        },
      )

      it('it is not hidden from screen readers', async () => {
        await render(() => <Avatar>{{ default: () => <b>Slot</b> }}</Avatar>)
        expect(one(`${FALLBACK} b`)!.closest('[aria-hidden]')).toBeNull()
      })
    })
  })

  describe('Context AvatarGroup', () => {
    const expectSameLook = async (own: AvatarProps, expected: AvatarProps) => {
      const grouped = await render(() => (
        <AvatarGroup variant="solid" color="success" size="lg">
          {viewAvatar({ ...own })}
        </AvatarGroup>
      ))
      const alone = await render(viewAvatar({ ...expected }))
      expect(grouped.container.querySelector(ROOT)!.outerHTML).toBe(
        alone.container.querySelector(ROOT)!.outerHTML,
      )
    }

    describe('in avatarGroup', () => {
      it('it looks solid, success and lg', async () => {
        await expectSameLook({}, { variant: 'solid', color: 'success', size: 'lg' })
      })
    })

    describe('in avatarGroup with own variant', () => {
      it("it looks outline, with the group's color and size", async () => {
        await expectSameLook(
          { variant: 'outline' },
          { variant: 'outline', color: 'success', size: 'lg' },
        )
      })
    })

    describe('in avatarGroup with own color', () => {
      it("it looks error, with the group's variant and size", async () => {
        await expectSameLook({ color: 'error' }, { variant: 'solid', color: 'error', size: 'lg' })
      })
    })

    describe('in avatarGroup with color empty', () => {
      it("it looks success, the group's color", async () => {
        await expectSameLook({ color: '' }, { variant: 'solid', color: 'success', size: 'lg' })
      })
    })

    describe('in avatarGroup with own size', () => {
      it("it is lg, the group's size", async () => {
        await expectSameLook({ size: 'xs' }, { variant: 'solid', color: 'success', size: 'lg' })
      })
    })
  })

  describe('Behavior announcements', () => {
    describe('an avatar without a name is silent', () => {
      it.each([{}, { 'aria-label': '' }, { 'aria-labelledby': '' }])(
        'it has no role, with %j',
        async (attrs) => {
          await render(viewAvatar(attrs))
          expect(one(ROOT)).not.toHaveAttribute('role')
        },
      )

      it.each([
        { shows: 'text', view: viewAvatar },
        { shows: 'icon', view: viewIconAvatar },
      ])('screen readers find nothing to read in it, with its $shows', async ({ view }) => {
        const { container } = await render(view())
        container.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove())
        expect(container.textContent).toBe('')
        expect(container.querySelector('[role], [aria-label], svg')).toBeNull()
      })
    })

    describe('a named avatar is an image', () => {
      it.each([{ 'aria-label': 'Ada Lovelace' }, { 'aria-labelledby': 'avatar-name' }])(
        'it is announced as one image named by it, with %j',
        async (attrs) => {
          await render(() => (
            <div>
              <span id="avatar-name">Ada Lovelace</span>
              {viewAvatar(attrs)}
            </div>
          ))
          expect(one(ROOT)).toHaveAttribute('role', 'img')
          expect(one(ROOT)).toHaveAccessibleName('Ada Lovelace')
        },
      )
    })

    describe('an avatar with a role of its own keeps it', () => {
      it.each([{}, { 'aria-label': 'Ada Lovelace' }])(
        'it keeps that role, with %j',
        async (attrs) => {
          await render(viewAvatar({ role: 'presentation', ...attrs }))
          expect(one(ROOT)).toHaveAttribute('role', 'presentation')
        },
      )
    })

    describe('a button, a link or a component keeps its own role', () => {
      it.each([
        { as: 'button' },
        { as: 'button', 'aria-label': 'Ada Lovelace' },
        { as: 'a', href: '#' },
        { as: 'a', href: '#', 'aria-label': 'Ada Lovelace' },
        { as: Section },
        { as: Section, 'aria-label': 'Ada Lovelace' },
      ])('no role is added to it, with %o', async (props) => {
        await render(viewAvatar(props))
        expect(one(ROOT)).not.toHaveAttribute('role')
      })
    })
  })
})
