import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { AvatarFallback, Avatar as AvatarRoot, AvatarImage } from '@ui-sdk/vue/avatar'
import {
  Avatar,
  AvatarGroup,
  avatarImageAttrsExclude,
  Icon,
  iconAttrsExclude,
  themeColors,
  type AvatarProps,
  type AvatarSize,
  type IconName,
} from '@nono/ui'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { forceStates, type ForcedState } from '@test/shared/states'
import {
  alpha,
  expectCenteredRow,
  expectSameSize,
  expectStyle,
  radius,
  spacing,
  text as textSize,
  weight,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="avatar-root"]'
const IMAGE = '[data-ui="avatar-image"]'
const FALLBACK = '[data-ui="avatar-fallback"]'
const TEXT = '[data-ui="avatar-text"]'
const ICON = '[data-ui="avatar-icon"]'

const PORTRAIT = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="10"/>',
)}`

// The fallback stays next to an image that does not load, so all the nodes render.
const BROKEN_IMAGE = 'data:image/png;base64,broken'

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

const viewAvatar = (props: Record<string, unknown> = {}) => <Avatar text="al" {...props} />

const viewIconAvatar = (props: Record<string, unknown> = {}) => <Avatar {...props} />

const viewImageAvatar = (props: Record<string, unknown> = {}) =>
  viewAvatar({ image: BROKEN_IMAGE, ...props })

const viewPortrait = (props: Record<string, unknown> = {}) =>
  viewAvatar({ image: PORTRAIT, ...props })

const imageLoaded = async (container: Element = document.body) => {
  await expect
    .poll(() => container.querySelector(ROOT)!.getAttribute('data-loading-status'))
    .toBe('loaded')
}

const force = async (state: ForcedState) => {
  one(ROOT)!.setAttribute('data-force', state)
  await forceStates()
}

const expectSameLook = async (props: Record<string, unknown>, expected: AvatarProps) => {
  const actual = (await render(viewAvatar(props))).container
  const reference = (await render(viewAvatar({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

type Line = [fact: string, value: string]

const sizes: { size: AvatarSize; box: Line; text: Line }[] = [
  {
    size: 'xs',
    box: ['it is the smallest', spacing(6)],
    text: ['its text is tiny', '10px'],
  },
  {
    size: 'sm',
    box: ['it is small', spacing(8)],
    text: ['its text is extra small', textSize('xs')],
  },
  {
    size: 'md',
    box: ['it is medium', spacing(10)],
    text: ['its text is small', textSize('sm')],
  },
  {
    size: 'lg',
    box: ['it is large', spacing(12)],
    text: ['its text is base', textSize('base')],
  },
  {
    size: 'xl',
    box: ['it is extra large', spacing(14)],
    text: ['its text is large', textSize('lg')],
  },
  {
    size: '2xl',
    box: ['it is the largest', spacing(16)],
    text: ['its text is extra large', textSize('xl')],
  },
]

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

    // Until it loads, ui-sdk keeps the aria-hidden of the image by itself.
    describe('with the image loaded', () => {
      uiTests({
        name: 'avatar',
        nodes: ['image'],
        render: viewPortrait,
        kept: { image: avatarImageAttrsExclude },
        act: imageLoaded,
      })
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'avatar', render: viewImageAvatar })
  })

  describe('Base', () => {
    describe('every avatar', () => {
      beforeEach(async () => {
        await render(viewIconAvatar())
      })

      it("its root is ui-sdk's Avatar", () => {
        expect(received(ROOT, AvatarRoot)).toBeDefined()
      })

      it("its fallback is ui-sdk's AvatarFallback, a span inside the root", () => {
        expect(received(FALLBACK, AvatarFallback)).toBeDefined()
        expect(one(FALLBACK)!.tagName).toBe('SPAN')
        expect(one(FALLBACK)!.parentElement).toBe(one(ROOT))
      })

      it('it sits in a line of text', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
      })

      it('it is centered in its line', () => {
        expect(one(ROOT)).toHaveStyle({ verticalAlign: 'middle' })
      })

      it('it does not shrink', () => {
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })

      it('it is round', () => {
        expectStyle(ROOT, { borderRadius: radius('full') })
      })

      it('it clips its content', () => {
        expect(one(ROOT)).toHaveStyle({ overflow: 'hidden' })
      })

      it('it is a positioning context for its image while hidden', () => {
        expect(one(ROOT)).toHaveStyle({ position: 'relative' })
      })

      it('its content cannot be selected', () => {
        expect(one(ROOT)).toHaveStyle({ userSelect: 'none' })
      })

      it('its fallback fills it', () => {
        expectSameSize(FALLBACK, ROOT)
      })

      it('its fallback is round and has a border', () => {
        expectStyle(FALLBACK, { borderRadius: radius('full') })
        expect(one(FALLBACK)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
      })

      it('its fallback centers its content', () => {
        expectCenteredRow(FALLBACK, [ICON])
      })
    })
  })

  describe('Prop image', () => {
    describe('with image', () => {
      beforeEach(async () => {
        await render(viewPortrait())
        await imageLoaded()
      })

      it("ui-sdk's AvatarImage receives it as src, with an empty alt", () => {
        expect(received(IMAGE, AvatarImage)).toMatchObject({
          attrs: { src: PORTRAIT, alt: '' },
        })
      })

      it('it fills the avatar', () => {
        expectSameSize(IMAGE, ROOT)
      })

      it('it is cropped to cover the avatar, not stretched', () => {
        expect(one(IMAGE)).toHaveStyle({ objectFit: 'cover' })
      })
    })

    describe('with image empty', () => {
      it.each(['', undefined])('there is no image with %j', async (image) => {
        await render(viewAvatar({ image }))
        expect(one(ROOT)).not.toBeNull()
        expect(one(IMAGE)).toBeNull()
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      it.each(['al', ' al '])(
        'the fallback shows it in a span, without the spaces, with %j',
        async (text) => {
          await render(Avatar, { props: { text } })
          expect(one(TEXT)!.tagName).toBe('SPAN')
          expect(one(TEXT)!.parentElement).toBe(one(FALLBACK))
          expect(one(TEXT)!.textContent).toBe('al')
        },
      )

      it('it is hidden from screen readers', async () => {
        await render(viewAvatar())
        expect(one(TEXT)).toHaveAttribute('aria-hidden', 'true')
      })

      it('there is no icon, even with icon', async () => {
        await render(viewAvatar({ icon: 'heart' }))
        expect(one(TEXT)).not.toBeNull()
        expect(one(ICON)).toBeNull()
      })

      it('it is medium weight', async () => {
        await render(viewAvatar())
        expectStyle(TEXT, { fontWeight: weight('medium') })
      })

      it('it is in uppercase', async () => {
        await render(viewAvatar())
        expect(one(TEXT)).toHaveStyle({ textTransform: 'uppercase' })
      })
    })

    describe('with text empty', () => {
      it.each(['', '  ', undefined])(
        'the fallback shows the icon, with no text, with %j',
        async (text) => {
          await render(Avatar, { props: { text } })
          expect(one(FALLBACK)).toContainElement(one(ICON) as HTMLElement)
          expect(one(TEXT)).toBeNull()
        },
      )
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(Avatar, { props: { icon: 'heart' } })
      })

      it('the fallback shows the heart icon', () => {
        expect(one(FALLBACK)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'heart' } })
      })

      it('the icon is half the size of the fallback', () => {
        expectStyle(ICON, { width: '50%', height: '50%' })
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('the fallback shows the user icon with %j', async (icon) => {
        await render(Avatar, { props: { icon: icon as IconName | undefined } })
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'user' } })
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewAvatar({ variant: 'solid', as: 'button' }))
      })

      it('its fallback has no visible border', () => {
        expect(one(FALLBACK)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color', () => {
        expectStyle(FALLBACK, { backgroundColor: 'var(--avatar-color)' })
      })

      it("its text is in the color's foreground", () => {
        expectStyle(FALLBACK, { color: 'var(--avatar-color-foreground)' })
      })

      it('when pressable, its background is the color at 90% on hover', async () => {
        await force('hover')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 90) })
      })

      it('when pressable, its background is the color at 80% on press', async () => {
        await force('active')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 80) })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewAvatar({ variant: 'outline', as: 'button' }))
      })

      it('its fallback has a border in the text tone at 40%', () => {
        expectStyle(FALLBACK, { borderColor: alpha('--avatar-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(FALLBACK)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(FALLBACK, { color: 'var(--avatar-color-text)' })
      })

      it('when pressable, its background is the color at 10% on hover', async () => {
        await force('hover')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 10) })
      })

      it('when pressable, its background is the color at 20% on press', async () => {
        await force('active')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 20) })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewAvatar({ variant: 'soft', as: 'button' }))
      })

      it('its fallback has no visible border', () => {
        expect(one(FALLBACK)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(FALLBACK, { color: 'var(--avatar-color-text)' })
      })

      it('when pressable, its background is the color at 20% on hover', async () => {
        await force('hover')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 20) })
      })

      it('when pressable, its background is the color at 30% on press', async () => {
        await force('active')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 30) })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewAvatar({ variant: 'subtle', as: 'button' }))
      })

      it('its fallback has a border in the text tone at 20%', () => {
        expectStyle(FALLBACK, { borderColor: alpha('--avatar-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(FALLBACK, { color: 'var(--avatar-color-text)' })
      })

      it('when pressable, its background is the color at 15% on hover', async () => {
        await force('hover')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 15) })
      })

      it('when pressable, its background is the color at 25% on press', async () => {
        await force('active')
        expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 25) })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like soft with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'soft' })
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewAvatar({ color }))
        expectTokens(one(ROOT)!, 'avatar', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewAvatar({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'avatar', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like neutral with %j',
        async (color) => {
          await render(viewAvatar({ color }))
          expectFill(one(ROOT)!, 'avatar', 'neutral')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)(
      'with size $size',
      ({ size, box: [boxFact, side], text: [textFact, fontSize] }) => {
        beforeEach(async () => {
          await render(viewAvatar({ size }))
        })

        it(boxFact, () => {
          expectStyle(ROOT, { width: side, height: side })
        })

        it(textFact, () => {
          expectStyle(TEXT, { fontSize })
        })
      },
    )

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })
  })

  describe('Prop delay', () => {
    describe('with delay', () => {
      it("ui-sdk's AvatarFallback receives it", async () => {
        await render(viewAvatar({ delay: 50 }))
        await expect.poll(() => one(FALLBACK)).not.toBeNull()
        expect(received(FALLBACK, AvatarFallback)).toMatchObject({ props: { delay: 50 } })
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

    describe('with a root that can be pressed', () => {
      describe.each([{ as: 'button' }, { as: 'a', href: '#ada' }])('with as $as', (props) => {
        beforeEach(async () => {
          await render(viewImageAvatar(props))
        })

        it('it shows a pointer', () => {
          expect(one(ROOT)).toHaveStyle({ cursor: 'pointer' })
        })

        it('the background of its fallback changes smoothly', () => {
          expect(one(FALLBACK)).toHaveStyle({ transitionProperty: 'background-color' })
        })

        it('its image darkens smoothly', () => {
          expect(one(IMAGE)).toHaveStyle({ transitionProperty: 'filter' })
        })

        it('its image is a little darker on hover', async () => {
          await force('hover')
          expectStyle(IMAGE, { filter: 'brightness(90%)' })
        })

        it('its image is darker on press', async () => {
          await force('active')
          expectStyle(IMAGE, { filter: 'brightness(80%)' })
        })

        it('focused from the keyboard, it has an outline in the text tone at 30%', async () => {
          await force('focus')
          expect(one(ROOT)).toHaveStyle({ outlineStyle: 'solid', outlineWidth: '3px' })
          expectStyle(ROOT, { outlineColor: alpha('--avatar-color-text', 30) })
        })
      })
    })

    describe('with a root that cannot be pressed', () => {
      describe.each(['li', 'a'])('with as %s', (as) => {
        beforeEach(async () => {
          await render(viewImageAvatar({ as }))
        })

        it('it shows no pointer', () => {
          expect(one(ROOT)).not.toHaveStyle({ cursor: 'pointer' })
        })

        it('on hover, its fallback keeps the background of its variant, in soft the color at 10%', async () => {
          await force('hover')
          expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 10) })
        })

        it('its image does not darken on hover', async () => {
          await force('hover')
          expect(one(IMAGE)).toHaveStyle({ filter: 'none' })
        })
      })
    })

    describe('with a disabled root', () => {
      describe.each([
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#ada', 'aria-disabled': 'true' },
      ])('with %o', (props) => {
        beforeEach(async () => {
          await render(viewImageAvatar(props))
        })

        it('it shows a not-allowed cursor', () => {
          expect(one(ROOT)).toHaveStyle({ cursor: 'not-allowed' })
        })

        it('it is faded', () => {
          expect(one(ROOT)).toHaveStyle({ opacity: '0.5' })
        })

        it('on hover, its fallback keeps the background of its variant, in soft the color at 10%', async () => {
          await force('hover')
          expectStyle(FALLBACK, { backgroundColor: alpha('--avatar-color', 10) })
        })

        it('its image does not darken on hover', async () => {
          await force('hover')
          expect(one(IMAGE)).toHaveStyle({ filter: 'none' })
        })
      })
    })
  })

  describe('Emit loadingStatusChange', () => {
    describe('loadingStatusChange', () => {
      it('the avatar emits it once, with the same values', async () => {
        const onLoadingStatusChange = vi.fn()
        await render(viewPortrait({ onLoadingStatusChange }))
        await imageLoaded()
        const loaded = onLoadingStatusChange.mock.calls.filter(([status]) => status === 'loaded')
        expect(loaded).toEqual([['loaded', expect.objectContaining({ reason: 'image-load' })]])
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<AvatarProps>([{ text: 'al' }, { text: undefined }])(
        'the slot content shows in the fallback, in place of the text and the icon, with text $text',
        async (props) => {
          await render(() => <Avatar {...props}>{{ default: () => <b>Slot</b> }}</Avatar>)
          expect(one(FALLBACK)!.innerHTML).toBe('<b>Slot</b>')
        },
      )

      it('it is not hidden from screen readers', async () => {
        await render(() => <Avatar>{{ default: () => <b>Slot</b> }}</Avatar>)
        expect(one(`${FALLBACK} b`)!.closest('[aria-hidden]')).toBeNull()
      })
    })
  })

  describe('Context AvatarGroup', () => {
    const viewGrouped = (props: Record<string, unknown> = {}) => (
      <AvatarGroup variant="solid" color="success" size="lg">
        {viewAvatar(props)}
      </AvatarGroup>
    )

    const expectGroupedLook = async (own: Record<string, unknown>, expected: AvatarProps) => {
      const grouped = (await render(() => viewGrouped(own))).container
      const alone = (await render(viewAvatar({ ...expected }))).container
      expect(grouped.querySelector(ROOT)!.outerHTML).toBe(alone.querySelector(ROOT)!.outerHTML)
    }

    describe('in avatarGroup', () => {
      it('it looks solid, success and lg', async () => {
        await expectGroupedLook({}, { variant: 'solid', color: 'success', size: 'lg' })
      })
    })

    describe('in avatarGroup with own variant', () => {
      it("it looks outline, with the group's color and size", async () => {
        await expectGroupedLook(
          { variant: 'outline' },
          { variant: 'outline', color: 'success', size: 'lg' },
        )
      })
    })

    describe('in avatarGroup with own color', () => {
      it("it looks error, with the group's variant and size", async () => {
        await expectGroupedLook(
          { color: 'error' },
          { variant: 'solid', color: 'error', size: 'lg' },
        )
      })
    })

    describe('in avatarGroup with color empty', () => {
      it("it looks success, the group's color", async () => {
        await expectGroupedLook({ color: '' }, { variant: 'solid', color: 'success', size: 'lg' })
      })
    })

    describe('in avatarGroup with own size', () => {
      it("it is lg, the group's size", async () => {
        await expectGroupedLook({ size: 'xs' }, { variant: 'solid', color: 'success', size: 'lg' })
      })
    })

    describe('in avatarGroup with a root that can be pressed', () => {
      it('it is over the avatars next to it, so its outline shows whole', async () => {
        await render(() => viewGrouped({ as: 'button' }))
        await force('focus')
        expect(one(ROOT)).toHaveStyle({ zIndex: '10' })
      })
    })
  })

  describe('Behavior announcements', () => {
    describe('an avatar with a name is an image', () => {
      it.each([
        { 'aria-label': 'Ada Lovelace' },
        { 'aria-labelledby': 'avatar-name' },
        { ui: { root: () => ({ 'aria-label': 'Ada Lovelace' }) } },
        { ui: { root: () => ({ 'aria-labelledby': 'avatar-name' }) } },
      ])('it is an image with that name, with %o', async (props) => {
        await render(() => (
          <div>
            <span id="avatar-name">Ada Lovelace</span>
            {viewAvatar(props)}
          </div>
        ))
        expect(one(ROOT)).toHaveAttribute('role', 'img')
        expect(one(ROOT)).toHaveAccessibleName('Ada Lovelace')
      })
    })

    describe('an avatar without a name has no role', () => {
      it.each([{}, { 'aria-label': '' }, { 'aria-labelledby': '' }])(
        'it has no role, with %j',
        async (attrs) => {
          await render(viewAvatar(attrs))
          expect(one(ROOT)).not.toHaveAttribute('role')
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
        { as: 'a', href: '#ada' },
        { as: 'a', href: '#ada', 'aria-label': 'Ada Lovelace' },
        { as: Section },
        { as: Section, 'aria-label': 'Ada Lovelace' },
      ])('no role is added to it, with %o', async (props) => {
        await render(viewAvatar(props))
        expect(one(ROOT)).not.toHaveAttribute('role')
      })
    })
  })
})
