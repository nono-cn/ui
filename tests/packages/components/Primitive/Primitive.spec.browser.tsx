import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import {
  Comment,
  defineComponent,
  Fragment,
  h,
  ref,
  useTemplateRef,
  type ComponentPublicInstance,
  type FunctionalComponent,
  type Ref,
  type VNodeChild,
} from 'vue'
import Primitive from '@/components/Primitive/Primitive'

type Attributes = Record<string, unknown>
type Slot = () => VNodeChild
type Collect = (primitive: Element | ComponentPublicInstance | null) => void

const Quote: FunctionalComponent = (_, { slots }) => <blockquote>{slots.default?.()}</blockquote>

describe('Primitive', () => {
  describe('Prop as', () => {
    describe('with as a', () => {
      it('it renders an a with the slot inside, and nothing around it', async () => {
        const { container } = await render(() => <Primitive as="a">Text</Primitive>)
        expect(container.innerHTML).toBe('<a>Text</a>')
      })
    })

    describe('with as a component', () => {
      it('it renders that component with the slot inside, and nothing around it', async () => {
        const { container } = await render(() => <Primitive as={Quote}>Text</Primitive>)
        expect(container.innerHTML).toBe('<blockquote>Text</blockquote>')
      })
    })

    describe('with as empty', () => {
      it.each(['', undefined])('it renders a div with the slot inside with %j', async (as) => {
        const { container } = await render(() => <Primitive as={as}>Text</Primitive>)
        expect(container.innerHTML).toBe('<div>Text</div>')
      })
    })
  })

  describe('Prop asChild', () => {
    const warn = vi.spyOn(console, 'warn')

    beforeEach(() => {
      warn.mockReset()
    })

    afterAll(() => {
      warn.mockRestore()
    })

    describe('with asChild', () => {
      it.each([
        { child: 'element', slot: () => <b>Text</b>, html: '<b>Text</b>' },
        {
          child: 'component',
          slot: () => <Quote>Text</Quote>,
          html: '<blockquote>Text</blockquote>',
        },
      ])(
        'it renders the $child of the slot, with nothing around it nor a warning',
        async ({ slot, html }) => {
          const { container } = await render(() => <Primitive asChild>{slot()}</Primitive>)
          expect(container.innerHTML).toBe(html)
          expect(warn).not.toHaveBeenCalled()
        },
      )
    })

    describe('with asChild and as', () => {
      it('it renders the button, without an a', async () => {
        const { container } = await render(() => (
          <Primitive asChild as="a">
            <button>Text</button>
          </Primitive>
        ))
        expect(container.innerHTML).toBe('<button>Text</button>')
      })
    })

    describe('with asChild and an element among what shows nothing', () => {
      it('it renders that element, with nothing around it nor a warning', async () => {
        const { container } = await render(() => (
          <Primitive asChild>
            {h(Comment, 'v-if')}
            {h(Fragment)}
            <>
              {null}
              {false}{' '}
              <>
                <button>Text</button>
              </>
            </>
          </Primitive>
        ))
        expect(container.innerHTML).toBe('<button>Text</button>')
        expect(warn).not.toHaveBeenCalled()
      })
    })

    describe('with asChild and more than one element', () => {
      it.each([
        { rest: 'another element', slot: () => [<button>Text</button>, <b>Rest</b>] },
        { rest: 'text before it', slot: () => ['Rest', <button>Text</button>] },
        {
          rest: 'text in a fragment',
          slot: () => [
            <>
              <button>Text</button>Rest
            </>,
          ],
        },
      ])('it renders only the first element and warns about $rest', async ({ slot }) => {
        const { container } = await render(() => <Primitive asChild>{slot()}</Primitive>)
        expect(container.innerHTML).toBe('<button>Text</button>')
        expect(warn.mock.lastCall![0]).toContain('the rest is left out')
      })
    })

    describe('with asChild and only text', () => {
      it('it renders a span with the text', async () => {
        const { container } = await render(() => <Primitive asChild>Text</Primitive>)
        expect(container.innerHTML).toBe('<span>Text</span>')
      })
    })

    describe('with asChild and nothing that shows', () => {
      it.each([
        { slot: 'no slot', view: () => <Primitive asChild /> },
        { slot: 'a comment', view: () => <Primitive asChild>{h(Comment, 'v-if')}</Primitive> },
      ])('it renders an empty span, hidden, with $slot', async ({ view }) => {
        const { container } = await render(view)
        expect(container.innerHTML).toBe('<span hidden=""></span>')
      })
    })

    describe('with asChild and an element that changes', () => {
      const Inner = defineComponent((_, { slots }) => () => (
        <Primitive asChild>{() => slots.default?.()}</Primitive>
      ))

      it.each([
        {
          primitive: 'the primitive',
          view: (slot: Slot, collect: Collect) => (
            <Primitive asChild ref={collect}>
              {slot}
            </Primitive>
          ),
        },
        {
          primitive: 'a primitive around it',
          view: (slot: Slot, collect: Collect) => (
            <Primitive asChild ref={collect}>
              <Inner>{slot}</Inner>
            </Primitive>
          ),
        },
      ])('the component that renders $primitive gets the new one in its ref', async ({ view }) => {
        const changed = ref(false)
        const elements: unknown[] = []
        const slot = () => (changed.value ? <b>New</b> : <button>Old</button>)
        const collect: Collect = (primitive) => {
          elements.push((primitive as ComponentPublicInstance | null)?.$el)
        }
        const { container } = await render(() => view(slot, collect))
        changed.value = true
        await expect.poll(() => container.innerHTML).toBe('<b>New</b>')
        await expect.poll(() => elements.at(-1)).toBe(container.firstElementChild)
      })
    })
  })

  describe('Attrs', () => {
    const renderChild = async (given: Attributes, own: Attributes) => {
      const { container } = await render(() => (
        <Primitive asChild {...given}>
          <button {...own}>Text</button>
        </Primitive>
      ))
      return container.firstElementChild
    }

    describe('with attrs', () => {
      it.each([
        { given: 'as', props: { as: 'a' }, slot: () => <b>Text</b> },
        {
          given: 'asChild',
          props: { asChild: true },
          slot: () => (
            <button>
              <b>Text</b>
            </button>
          ),
        },
        { given: 'asChild and only text', props: { asChild: true }, slot: () => 'Text' },
        { given: 'asChild and nothing', props: { asChild: true }, slot: () => null },
      ])('they reach only the element it renders with $given', async ({ props, slot }) => {
        const { container } = await render(() => (
          <Primitive {...props} {...{ title: 'given' }}>
            {slot()}
          </Primitive>
        ))
        expect([...container.querySelectorAll('[title="given"]')]).toEqual([
          container.firstElementChild,
        ])
      })
    })

    describe('with attrs that the element already has', () => {
      it('the element keeps its own', async () => {
        expect(await renderChild({ id: 'given' }, { id: 'own' })).toHaveAttribute('id', 'own')
      })
    })

    describe('with attrs that the element has as undefined', () => {
      it('the element gets the given one', async () => {
        expect(await renderChild({ id: 'given' }, { id: undefined })).toHaveAttribute('id', 'given')
      })
    })

    describe('with class and style', () => {
      it('the element has both classes', async () => {
        expect(await renderChild({ class: 'given' }, { class: 'own' })).toHaveClass('given', 'own')
      })

      it('it has both styles, its own where they set the same property', async () => {
        const given = { style: { opacity: '0.5', color: 'rgb(255, 0, 0)' } }
        const own = { style: { color: 'rgb(0, 0, 255)' } }
        expect(await renderChild(given, own)).toHaveStyle({
          opacity: '0.5',
          color: 'rgb(0, 0, 255)',
        })
      })
    })

    describe('with a listener for the same event', () => {
      it("both run, the element's first", async () => {
        const calls: string[] = []
        const button = await renderChild(
          { onClick: () => calls.push('given') },
          { onClick: () => calls.push('own') },
        )
        await userEvent.click(button!)
        expect(calls).toEqual(['own', 'given'])
      })
    })

    describe('with a listener given twice', () => {
      it('each listener runs once', async () => {
        const shared = vi.fn()
        const given = vi.fn()
        const button = await renderChild({ onClick: [shared, given] }, { onClick: shared })
        await userEvent.click(button!)
        expect(shared).toHaveBeenCalledOnce()
        expect(given).toHaveBeenCalledOnce()
      })
    })

    describe('with a ref in the element', () => {
      it('the component that wrote it gets the element', async () => {
        let button: Readonly<Ref<Element | null>> | undefined
        // By name: only a ref like this one depends on which component it belongs to.
        const Owner = defineComponent(() => {
          button = useTemplateRef<Element>('button')
          return () => (
            <Primitive asChild>
              <button ref="button">Text</button>
            </Primitive>
          )
        })
        const { container } = await render(Owner)
        expect(button!.value).toBe(container.firstElementChild)
      })
    })
  })
})
