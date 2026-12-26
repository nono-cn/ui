import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  iconAttrsExclude,
  Marker,
  markerLeadingAttrsExclude,
  type IconName,
  type MarkerProps,
} from '@nono/ui'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="marker-root"]'
const LEADING = '[data-ui="marker-leading"]'
const ICON = '[data-ui="marker-icon"]'
const LOADING_ICON = '[data-ui="marker-loading-icon"]'
const LABEL = '[data-ui="marker-label"]'

const viewMarker = (props: Record<string, unknown> = {}) => (
  <Marker label="Marker" icon="check" {...props} />
)

const viewLoadingMarker = (props: Record<string, unknown> = {}) =>
  viewMarker({ loading: true, ...props })

const expectSameLook = async (props: Record<string, unknown>, expected: MarkerProps) => {
  const actual = (await render(viewMarker(props))).container
  const reference = (await render(viewMarker({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

describe('Marker', () => {
  describe('Ui', () => {
    uiTests({
      name: 'marker',
      nodes: ['root', 'leading', 'icon', 'label'],
      render: viewMarker,
      kept: { leading: markerLeadingAttrsExclude, icon: iconAttrsExclude },
    })

    uiTests({
      name: 'marker',
      nodes: ['loadingIcon'],
      render: viewLoadingMarker,
      kept: { loadingIcon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'marker', render: viewMarker })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewMarker, changes: { loading: [false, true] } })
  })

  describe('Base', () => {
    describe('every marker', () => {
      beforeEach(async () => {
        await render(Marker)
      })

      it('its text color and ring change with a transition', () => {
        expect(one(ROOT)).toHaveClass('transition-[color,box-shadow]')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Marker, { props: { label: 'Marker' } })
      })

      it('the label is a span that shows Marker', () => {
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent('Marker')
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %s', async (label) => {
        await render(Marker, { props: { label } })
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(Marker, { props: { icon: 'check', label: 'Marker' } })
      })

      it('the check icon shows before the label, in a span, the leading box', async () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('check'))
      })

      it('the leading box is hidden from screen readers', () => {
        expect(one(LEADING)).toHaveAttribute('aria-hidden', 'true')
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no leading box with %s', async (icon) => {
        await render(Marker, { props: { icon: icon as IconName | undefined } })
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like plain with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'plain' })
      })
    })
  })

  describe('Prop loading', () => {
    describe('with loading', () => {
      describe.each<MarkerProps>([{ icon: 'check' }, { icon: undefined }])(
        'with icon $icon',
        (props) => {
          beforeEach(async () => {
            await render(Marker, { props: { ...props, label: 'Marker', loading: true } })
          })

          it('the spinner icon shows in the leading box, in place of the icon', async () => {
            expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
            expect(one(LOADING_ICON)!.innerHTML).toBe(await iconMarkup('spinner'))
            expect(one(ICON)).toBeNull()
          })

          it('it is announced as a status', () => {
            expect(one(ROOT)).toHaveAttribute('role', 'status')
          })

          it('the loading icon spins', () => {
            expect(one(LOADING_ICON)).toHaveClass('animate-spin')
          })

          it('the label shimmers', () => {
            expect(one(LABEL)).toHaveClass('shimmer')
          })
        },
      )
    })

    describe('with loading and loadingIcon', () => {
      beforeEach(async () => {
        await render(Marker, { props: { loading: true, loadingIcon: 'search' } })
      })

      it('the search icon shows in the leading box, in place of the spinner', async () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(LOADING_ICON)!.innerHTML).toBe(await iconMarkup('search'))
      })
    })

    describe('with loading and a role', () => {
      it.each([
        ['an attribute', { role: 'note' }],
        ['ui', { ui: { root: () => ({ role: 'note' }) } }],
      ])('it is still announced as a status, with the role through %s', async (_, props) => {
        await render(viewLoadingMarker(props))
        expect(one(ROOT)).toHaveAttribute('role', 'status')
      })
    })

    describe('with loading and as', () => {
      it.each(['div', 'li', 'button'])(
        'it looks like without loading, with no role of its own, with %s',
        async (as) => {
          await expectSameLook({ as, loading: true }, { as })
          expect(one(ROOT)).not.toHaveAttribute('role')
        },
      )
    })

    describe('without loading', () => {
      describe.each([false, undefined])('with loading %s', (loading) => {
        beforeEach(async () => {
          await render(viewMarker({ loading }))
        })

        it('there is no loading icon', () => {
          expect(one(LOADING_ICON)).toBeNull()
        })

        it('it has no role', () => {
          expect(one(ROOT)).not.toHaveAttribute('role')
        })

        it('the label does not shimmer', () => {
          expect(one(LABEL)).not.toHaveClass('shimmer')
        })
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
      ])('the root is a $tag, with the icon and label inside it', async ({ as, tag }) => {
        await render(viewMarker({ as }))
        expect(one(ROOT)!.tagName).toBe(tag)
        expect(one(ROOT)).toContainElement(one(LEADING) as HTMLElement)
        expect(one(ROOT)).toContainElement(one(LABEL) as HTMLElement)
      })
    })

    describe('without as', () => {
      it('the root is a div', async () => {
        await render(viewMarker())
        expect(one(ROOT)!.tagName).toBe('DIV')
      })
    })

    describe('with a pressable root', () => {
      it.each([{ as: 'button' }, { as: 'a', href: '#' }])(
        'it shows a pointer with %o',
        async (props) => {
          await render(viewMarker(props))
          expect(getComputedStyle(one(ROOT)!).cursor).toBe('pointer')
        },
      )
    })

    describe('with a root that cannot be pressed', () => {
      it.each([{ as: 'li' }, { as: 'a' }])('it shows no pointer with %o', async (props) => {
        await render(viewMarker(props))
        expect(getComputedStyle(one(ROOT)!).cursor).not.toBe('pointer')
      })
    })

    describe('with a disabled root', () => {
      it.each([
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#', 'aria-disabled': 'true' },
      ])('it shows a not-allowed cursor with %o', async (props) => {
        await render(viewMarker(props))
        expect(getComputedStyle(one(ROOT)!).cursor).toBe('not-allowed')
      })
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<MarkerProps>([{ label: 'Marker' }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Marker {...props}>{{ label: () => <b>Slot</b> }}</Marker>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot icon', () => {
    describe('with icon slot', () => {
      it.each<MarkerProps>([{ icon: 'check' }, { icon: undefined }])(
        'the slot content shows in the leading box, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <Marker {...props}>{{ icon: () => <b>Slot</b> }}</Marker>)
          expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })

    describe('with icon slot and loading', () => {
      beforeEach(async () => {
        await render(() => <Marker loading>{{ icon: () => <b>Slot</b> }}</Marker>)
      })

      it('the loading icon shows in the leading box, not the slot content', () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(LEADING)!.querySelector('b')).toBeNull()
      })
    })
  })

  describe('Slot loading', () => {
    describe('with loading slot', () => {
      beforeEach(async () => {
        await render(() => <Marker loading>{{ loading: () => <b>Slot</b> }}</Marker>)
      })

      it('the slot content shows in the leading box, in place of the loading icon', () => {
        expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
      })
    })

    describe('with loading slot without loading', () => {
      beforeEach(async () => {
        await render(() => (
          <Marker icon="check" loading={false}>
            {{ loading: () => <b>Slot</b> }}
          </Marker>
        ))
      })

      it('the slot content does not show', () => {
        expect(one(ROOT)!.querySelector('b')).toBeNull()
      })
    })
  })
})
