import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { Avatar, AvatarGroup, provideLocale, type AvatarGroupOverflowContext } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { all, one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="avatar-group-root"]'
const AVATAR = '[data-ui="avatar-root"]'
const FALLBACK = '[data-ui="avatar-fallback"]'
const OVERFLOW = '[data-ui="avatar-group-overflow"]'

const people = ['AL', 'GH', 'AT', 'KJ', 'LT']

const viewAvatarGroup = (props: Record<string, unknown> = {}) => (
  <AvatarGroup max={2} {...props}>
    {people.map((text) => (
      <Avatar text={text} />
    ))}
  </AvatarGroup>
)

const shown = () => [...one(ROOT)!.children].map((element) => element.textContent)

describe('AvatarGroup', () => {
  describe('Ui', () => {
    uiTests({ name: 'avatar-group', nodes: ['root', 'overflow'], render: viewAvatarGroup })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'avatar-group', render: viewAvatarGroup })
  })

  describe('Reactivity', () => {
    reactivityTests({
      render: viewAvatarGroup,
      changes: { variant: ['soft', 'solid'], color: ['neutral', 'primary'], size: ['sm', 'lg'] },
    })
  })

  describe('Base', () => {
    describe('every avatar group', () => {
      beforeEach(async () => {
        await render(viewAvatarGroup())
      })

      it('it is a div', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('it is announced as a group', () => {
        expect(one(ROOT)).toHaveAttribute('role', 'group')
      })
    })
  })

  describe('Prop max', () => {
    describe('with max', () => {
      beforeEach(async () => {
        await render(viewAvatarGroup({ max: 2 }))
      })

      it('only the first 2 show, in their order, and after them one avatar with +3', () => {
        expect(shown()).toEqual(['AL', 'GH', '+3'])
        expect(one(ROOT)!.lastElementChild).toBe(one(OVERFLOW))
      })

      it('that avatar is an image named 3 more', () => {
        expect(one(OVERFLOW)).toHaveAttribute('role', 'img')
        expect(one(OVERFLOW)).toHaveAccessibleName('3 more')
      })
    })

    describe('with max not reached', () => {
      it.each([5, 6])('every avatar shows, with no count, with %s', async (max) => {
        await render(viewAvatarGroup({ max }))
        expect(shown()).toEqual(people)
      })
    })

    describe('with max 0', () => {
      it.each([0, -1])('only the count shows, +5, with %s', async (max) => {
        await render(viewAvatarGroup({ max }))
        expect(shown()).toEqual(['+5'])
      })
    })

    describe('with max and decimals', () => {
      it('the first 2 show, with the count +3', async () => {
        await render(viewAvatarGroup({ max: 2.9 }))
        expect(shown()).toEqual(['AL', 'GH', '+3'])
      })
    })

    describe('with max empty', () => {
      it.each([undefined, NaN, Infinity])(
        'every avatar shows, with no count, with %s',
        async (max) => {
          await render(viewAvatarGroup({ max }))
          expect(shown()).toEqual(people)
        },
      )
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like soft with %s', async (variant) => {
        const unknown = (await render(viewAvatarGroup({ variant }))).container
        const soft = (await render(viewAvatarGroup({ variant: 'soft' }))).container
        expect(unknown.innerHTML).toBe(soft.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like neutral with %j',
        async (color) => {
          await render(viewAvatarGroup({ color }))
          expectFill(one(AVATAR)!, 'avatar', 'neutral')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewAvatarGroup({ size }))).container
        const md = (await render(viewAvatarGroup({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('they show in the group, with nothing around them', async () => {
        await render(viewAvatarGroup({ max: undefined }))
        expect([...one(ROOT)!.children]).toEqual(all(AVATAR))
        expect(all(AVATAR)).toHaveLength(5)
      })
    })

    describe('with default slot of a loop and a condition', () => {
      it('the first avatar and the first one of the loop show, and the count is +2', async () => {
        await render(() => (
          <AvatarGroup max={2}>
            <Avatar text="AL" />
            {false}
            {['AT', 'KJ', 'LT'].map((text) => (
              <Avatar text={text} />
            ))}
          </AvatarGroup>
        ))
        expect(shown()).toEqual(['AL', 'AT', '+2'])
      })
    })

    describe('with default slot of an avatar inside another element', () => {
      beforeEach(async () => {
        await render(() => (
          <AvatarGroup max={2} variant="solid" color="success" size="lg">
            <a href="#al">
              <Avatar text="AL" />
            </a>
            <Avatar text="GH" />
            <Avatar text="AT" />
          </AvatarGroup>
        ))
      })

      it('the link counts as one: it shows with the next avatar and the count +1', () => {
        expect(shown()).toEqual(['AL', 'GH', '+1'])
        expect(one(ROOT)!.firstElementChild!.localName).toBe('a')
      })

      it("the avatar inside it takes the group's variant, color and size", () => {
        const [inside, next] = all(AVATAR)
        const [insideFallback, nextFallback] = all(FALLBACK)
        expect(look(inside!)).toEqual(look(next!))
        expect(look(insideFallback!)).toEqual(look(nextFallback!))
      })
    })

    describe('with default slot and loose text', () => {
      it('only the avatar shows', async () => {
        await render(() => (
          <AvatarGroup>
            Members
            <Avatar text="AL" />
          </AvatarGroup>
        ))
        expect(one(ROOT)!.textContent).toBe('AL')
      })
    })
  })

  describe('Slot overflow', () => {
    const received: AvatarGroupOverflowContext[] = []

    const viewOverflow = (max: number) => (
      <AvatarGroup max={max}>
        {{
          default: () => people.map((text) => <Avatar text={text} />),
          overflow: (context: AvatarGroupOverflowContext) => {
            received.push(context)
            return <b>More</b>
          },
        }}
      </AvatarGroup>
    )

    beforeEach(() => {
      received.length = 0
    })

    describe('with overflow slot', () => {
      beforeEach(async () => {
        await render(viewOverflow(2))
      })

      it('the slot content shows after the avatars, in place of the count avatar', () => {
        expect(shown()).toEqual(['AL', 'GH', 'More'])
        expect(one(OVERFLOW)).toBeNull()
      })

      it('it receives count, 3', () => {
        expect(received.at(-1)!.count).toBe(3)
      })
    })

    describe('with overflow slot and every avatar in view', () => {
      it('the slot content does not show', async () => {
        await render(viewOverflow(5))
        expect(shown()).toEqual(people)
      })
    })
  })

  describe('Behavior localization', () => {
    describe('the count is named from the locale', () => {
      it('the count avatar is named 3 más', async () => {
        const Localized = defineComponent(() => {
          provideLocale('en', { messages: { moreCount: '{count} más' } })
          return () => viewAvatarGroup({ max: 2 })
        })
        await render(Localized)
        expect(one(OVERFLOW)).toHaveAccessibleName('3 más')
      })
    })
  })
})
