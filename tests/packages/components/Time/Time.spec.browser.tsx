import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent, ref } from 'vue'
import { Time, provideLocale } from '@nono/ui'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="time-root"]'
const FORMATTED = '[data-testid="formatted"]'

const datetime = '2026-04-22T08:30:00Z'

const viewTime = (props: Record<string, unknown> = {}) => <Time datetime={datetime} {...props} />

const LocaleProvider = defineComponent({
  props: { locale: { type: String, required: true } },
  setup(props, { slots }) {
    provideLocale(() => props.locale)
    return () => slots.default?.()
  },
})

describe('Time', () => {
  describe('showcases', () => {
    snapshotShowcases(Time, [
      // Default
      ['every time', { props: { datetime } }],
      // Datetime
      ['with datetime', { props: { datetime } }],
      ['with datetime invalid', { props: { datetime: 'not a date' } }],
      // Options
      [
        'with options dateStyle and timeStyle',
        { props: { datetime, options: { dateStyle: 'long', timeStyle: 'short' } } },
      ],
      ['with options locale', { props: { datetime, options: { locale: 'es-ES' } } }],
      ['with options locale invalid', { props: { datetime, options: { locale: 'not a locale' } } }],
      // Slots
      ['with default slot', { props: { datetime }, slots: { default: slot('default') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'time', nodes: ['root'], render: viewTime, kept: { root: ['datetime'] } })
    attrsTests({ name: 'time', render: viewTime })

    it('passes the formatted text to the default slot', async () => {
      const fallback = await render(() => <Time datetime={datetime} />)
      const text = fallback.container.querySelector(ROOT)!.textContent
      const { container } = await render(() => (
        <Time datetime={datetime}>
          {{
            default: ({ formatted }: { formatted: string }) => (
              <span data-testid="formatted">{formatted}</span>
            ),
          }}
        </Time>
      ))

      expect(text).not.toBe('')
      expect(container.querySelector(FORMATTED)!.textContent).toBe(text)
    })

    it('updates the text and datetime when datetime changes', async () => {
      const wrapper = mount(Time, { props: { datetime } })

      await wrapper.setProps({ datetime: '2027-01-05T10:00:00Z' })

      expect(wrapper.text()).toBe('1/5/2027')
      expect(wrapper.attributes('datetime')).toBe('2027-01-05T10:00:00.000Z')
    })

    it('formats in the locale of the app, region included', async () => {
      const { container } = await render(() => (
        <LocaleProvider locale="en-GB">
          <Time datetime={datetime} />
        </LocaleProvider>
      ))

      expect(container.querySelector(ROOT)!.textContent).toBe('22/04/2026')
    })

    it('updates the text when the locale of the app changes', async () => {
      const locale = ref('en-GB')
      const { container } = await render(() => (
        <LocaleProvider locale={locale.value}>
          <Time datetime={datetime} />
        </LocaleProvider>
      ))

      locale.value = 'es-ES'

      await expect.poll(() => container.querySelector(ROOT)!.textContent).toBe('22/4/2026')
    })
  })
})
