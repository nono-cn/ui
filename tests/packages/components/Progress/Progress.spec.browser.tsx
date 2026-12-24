import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Progress,
  progressRootAttrsExclude,
  progressValueAttrsExclude,
  provideLocale,
  type ProgressProps,
  type ProgressState,
  type ProgressValueState,
} from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="progress-root"]'
const LABEL = '[data-ui="progress-label"]'
const VALUE = '[data-ui="progress-value"]'
const TRACK = '[data-ui="progress-track"]'
const INDICATOR = '[data-ui="progress-indicator"]'

const viewProgress = (props: Record<string, unknown> = {}) => (
  <Progress value={60} label="Uploading" showValue {...props} />
)

const percentage = () => (one(ROOT) as HTMLElement).style.getPropertyValue('--progress-value')

const expectMarked = (attribute: string) => {
  for (const selector of [ROOT, LABEL, VALUE, TRACK, INDICATOR]) {
    expect(one(selector)).toHaveAttribute(attribute)
  }
}

const expectText = (text: string) => {
  expect(one(VALUE)!.textContent).toBe(text)
  expect(one(ROOT)).toHaveAttribute('aria-valuetext', text)
}

const expectSameLook = async (props: Record<string, unknown>, expected: ProgressProps) => {
  const actual = (await render(viewProgress(props))).container
  const reference = (await render(viewProgress({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

describe('Progress', () => {
  describe('Ui', () => {
    uiTests({
      name: 'progress',
      nodes: ['root', 'label', 'value', 'track', 'indicator'],
      render: viewProgress,
      kept: { root: progressRootAttrsExclude, value: progressValueAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'progress', render: viewProgress, kept: progressRootAttrsExclude })
  })

  describe('Reactivity', () => {
    reactivityTests({
      render: viewProgress,
      changes: { value: [20, 80], min: [0, 20], max: [100, 200] },
    })
  })

  describe('Base', () => {
    describe('every progress', () => {
      beforeEach(async () => {
        await render(Progress, { props: { 'aria-label': 'Loading' } as ProgressProps })
      })

      it('the root is a div announced as a progress bar', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
        expect(one(ROOT)).toHaveAttribute('role', 'progressbar')
      })

      it('the track is a div in the root, and the indicator is a div in the track', () => {
        expect(one(TRACK)!.tagName).toBe('DIV')
        expect(one(TRACK)!.parentElement).toBe(one(ROOT))
        expect(one(INDICATOR)!.tagName).toBe('DIV')
        expect(one(INDICATOR)!.parentElement).toBe(one(TRACK))
      })
    })
  })

  describe('Prop value', () => {
    describe('with value', () => {
      beforeEach(async () => {
        await render(viewProgress({ value: 60 }))
      })

      it('it is announced', () => {
        expect(one(ROOT)).toHaveAttribute('aria-valuenow', '60')
      })

      it('it sets --progress-value to 60%', () => {
        expect(percentage()).toBe('60%')
      })

      it('every node is marked as in progress', () => {
        expectMarked('data-progressing')
      })
    })

    describe('with value max', () => {
      it('every node is marked as complete', async () => {
        await render(viewProgress({ value: 5, max: 5 }))
        expectMarked('data-complete')
      })
    })

    describe('with value out of bounds', () => {
      it.each([
        { value: 150, nearest: '100' },
        { value: -20, nearest: '0' },
      ])('$value is announced as $nearest, and fills as it', async ({ value, nearest }) => {
        await render(viewProgress({ value }))
        expect(one(ROOT)).toHaveAttribute('aria-valuenow', nearest)
        expect(percentage()).toBe(`${nearest}%`)
      })
    })

    describe('with value null', () => {
      describe.each([null, undefined])('with value %s', (value) => {
        beforeEach(async () => {
          await render(viewProgress({ value }))
        })

        it('it announces no value', () => {
          expect(one(ROOT)).not.toHaveAttribute('aria-valuenow')
          expect(one(ROOT)).not.toHaveAttribute('aria-valuetext')
        })

        it('it does not set --progress-value', () => {
          expect(percentage()).toBe('')
        })

        it('every node is marked as indeterminate', () => {
          expectMarked('data-indeterminate')
        })
      })
    })
  })

  describe('Prop min', () => {
    describe('with min', () => {
      beforeEach(async () => {
        await render(viewProgress({ min: 50, value: 75 }))
      })

      it('the lowest value is announced as 50', () => {
        expect(one(ROOT)).toHaveAttribute('aria-valuemin', '50')
      })

      it('--progress-value is 50%', () => {
        expect(percentage()).toBe('50%')
      })
    })

    describe('without min', () => {
      it('the lowest value is announced as 0', async () => {
        await render(viewProgress())
        expect(one(ROOT)).toHaveAttribute('aria-valuemin', '0')
      })
    })
  })

  describe('Prop max', () => {
    describe('with max', () => {
      beforeEach(async () => {
        await render(viewProgress({ max: 5, value: 3 }))
      })

      it('the highest value is announced as 5', () => {
        expect(one(ROOT)).toHaveAttribute('aria-valuemax', '5')
      })

      it('--progress-value is 60%', () => {
        expect(percentage()).toBe('60%')
      })
    })

    describe('without max', () => {
      it('the highest value is announced as 100', async () => {
        await render(viewProgress())
        expect(one(ROOT)).toHaveAttribute('aria-valuemax', '100')
      })
    })
  })

  describe('Prop format', () => {
    describe('without format', () => {
      it('the value shows and is announced as 60%', async () => {
        await render(viewProgress({ value: 3, max: 5 }))
        expectText('60%')
      })
    })

    describe('with format percent', () => {
      it('the value shows and is announced as 33.3%', async () => {
        const format = { style: 'percent', maximumFractionDigits: 1 }
        await render(viewProgress({ value: 1, max: 3, format }))
        expectText('33.3%')
      })
    })

    describe('with format of another style', () => {
      it('the value shows and is announced as 2.4 GB', async () => {
        await render(
          viewProgress({ value: 2.4, max: 8, format: { style: 'unit', unit: 'gigabyte' } }),
        )
        expectText('2.4 GB')
      })
    })

    describe('with format function', () => {
      it('the value shows and is announced as what the function returns for value', async () => {
        await render(
          viewProgress({ value: 3, max: 5, format: (value: number) => `${value} files` }),
        )
        expectText('3 files')
      })
    })
  })

  describe('Prop locale', () => {
    const format = { style: 'decimal' }

    const viewInGermanApp = (props: Record<string, unknown> = {}) =>
      defineComponent(() => {
        provideLocale('de')
        return () => viewProgress({ value: 2.5, format, ...props })
      })

    describe('with locale', () => {
      it('the value is formatted in English', async () => {
        await render(viewInGermanApp({ locale: 'en' }))
        expectText('2.5')
      })
    })

    describe('without locale', () => {
      it('the value is formatted in German', async () => {
        await render(viewInGermanApp())
        expectText('2,5')
      })
    })
  })

  describe('Prop getValueLabel', () => {
    const getValueLabel = vi.fn((value: number | null) => `${value} of 12 files`)

    beforeEach(() => {
      getValueLabel.mockClear()
    })

    describe('with getValueLabel', () => {
      beforeEach(async () => {
        await render(viewProgress({ value: 3, max: 12, getValueLabel }))
      })

      it('the value is announced as what it returns', () => {
        expect(one(ROOT)).toHaveAttribute('aria-valuetext', '3 of 12 files')
      })

      it('the value on screen does not change', () => {
        expect(one(VALUE)!.textContent).toBe('25%')
      })

      it('it receives the value and its details', () => {
        expect(getValueLabel).toHaveBeenLastCalledWith(3, {
          formatted: '25%',
          percent: 25,
          min: 0,
          max: 12,
        })
      })
    })

    describe('with getValueLabel and value null', () => {
      beforeEach(async () => {
        await render(viewProgress({ value: null, max: 12, getValueLabel }))
      })

      it('it receives null, with formatted empty and percent null', () => {
        expect(getValueLabel).toHaveBeenLastCalledWith(null, {
          formatted: '',
          percent: null,
          min: 0,
          max: 12,
        })
      })

      it('what it returns is announced', () => {
        expect(one(ROOT)).toHaveAttribute('aria-valuetext', 'null of 12 files')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(viewProgress({ label: 'Uploading', showValue: false }))
      })

      it('it shows in a span, before the track', () => {
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)!.textContent).toBe('Uploading')
        expect(one(LABEL)!.nextElementSibling).toBe(one(TRACK))
      })

      it('it names the progress', () => {
        expect(one(ROOT)).toHaveAttribute('aria-labelledby', one(LABEL)!.id)
        expect(one(ROOT)).toHaveAccessibleName('Uploading')
      })
    })

    describe('with label and aria-label', () => {
      it('the aria-label names the progress', async () => {
        await render(viewProgress({ label: 'Uploading', 'aria-label': 'Uploading photos' }))
        expect(one(ROOT)).toHaveAccessibleName('Uploading photos')
      })
    })

    describe('with label empty', () => {
      describe.each(['', undefined])('with label %j', (label) => {
        beforeEach(async () => {
          await render(viewProgress({ label, 'aria-label': 'Uploading photos' }))
        })

        it('there is no label', () => {
          expect(one(LABEL)).toBeNull()
        })

        it('an aria-label names the progress', () => {
          expect(one(ROOT)).toHaveAccessibleName('Uploading photos')
        })
      })
    })
  })

  describe('Prop showValue', () => {
    describe('with showValue', () => {
      beforeEach(async () => {
        await render(viewProgress({ showValue: true }))
      })

      it('the formatted value shows in a span', () => {
        expect(one(VALUE)!.tagName).toBe('SPAN')
        expect(one(VALUE)!.textContent).toBe('60%')
      })

      it('it is hidden from screen readers', () => {
        expect(one(VALUE)).toHaveAttribute('aria-hidden', 'true')
      })

      it('it is between the label and the track', () => {
        expect(one(LABEL)!.nextElementSibling).toBe(one(VALUE))
        expect(one(VALUE)!.nextElementSibling).toBe(one(TRACK))
      })
    })

    describe('with showValue and value null', () => {
      it('the value renders, empty', async () => {
        await render(viewProgress({ showValue: true, value: null }))
        expect(one(VALUE)!.textContent).toBe('')
      })
    })

    describe('without showValue', () => {
      it.each([false, undefined])('there is no value with %s', async (showValue) => {
        await render(viewProgress({ showValue }))
        expect(one(VALUE)).toBeNull()
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777'])('it looks like primary with %j', async (color) => {
        await expectSameLook({ color }, { color: 'primary' })
      })

      it('where the theme does not define --missing, its fill is primary', async () => {
        await render(viewProgress({ color: 'missing' }))
        expectFill(one(ROOT)!, 'progress', 'primary')
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })
  })

  describe('Prop orientation', () => {
    describe('with orientation horizontal', () => {
      it('it is marked as horizontal', async () => {
        await render(viewProgress({ orientation: 'horizontal' }))
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'horizontal')
      })
    })

    describe('with orientation vertical', () => {
      it('it is marked as vertical', async () => {
        await render(viewProgress({ orientation: 'vertical' }))
        expect(one(ROOT)).toHaveAttribute('data-orientation', 'vertical')
      })
    })

    describe('with orientation unknown', () => {
      it.each(['diagonal', undefined])('it looks like horizontal with %s', async (orientation) => {
        await expectSameLook({ orientation }, { orientation: 'horizontal' })
      })
    })
  })

  describe('Prop animation', () => {
    const REVERSE = 'motion-safe:data-indeterminate:[animation-direction:reverse]'

    describe.each([
      { animation: 'carousel', name: 'carousel', reversed: true },
      { animation: 'carousel-inverse', name: 'carousel', reversed: false },
      { animation: 'swing', name: 'swing', reversed: true },
      { animation: 'elastic', name: 'elastic', reversed: true },
    ])('with animation $animation', ({ animation, name, reversed }) => {
      it.each([
        { orientation: 'horizontal', axis: 'inline' },
        { orientation: 'vertical', axis: 'block' },
      ])('the indicator moves along $axis when $orientation', async ({ orientation, axis }) => {
        await render(viewProgress({ value: null, animation, orientation }))
        expect(one(INDICATOR)).toHaveClass(
          `motion-safe:data-indeterminate:animate-progress-${name}-${axis}`,
        )
      })

      it(`it runs the other way only ${reversed ? 'with' : 'without'} inverted`, async () => {
        const { unmount } = await render(viewProgress({ value: null, animation, inverted: true }))
        expect(one(INDICATOR)!.classList.contains(REVERSE)).toBe(reversed)
        await unmount()

        await render(viewProgress({ value: null, animation, inverted: false }))
        expect(one(INDICATOR)!.classList.contains(REVERSE)).toBe(!reversed)
      })
    })

    describe('with animation and reduced motion', () => {
      it('the indicator pulses instead of moving', async () => {
        await render(viewProgress({ value: null }))
        expect(getComputedStyle(one(INDICATOR)!).animationName).toBe('pulse')
      })

      it.each(['horizontal', 'vertical'])('it covers the track when %s', async (orientation) => {
        await render(() => <div class="h-32">{viewProgress({ value: null, orientation })}</div>)
        const track = one(TRACK)!.getBoundingClientRect()
        expect(track.height).toBeGreaterThan(0)
        expect(one(INDICATOR)!.getBoundingClientRect().toJSON()).toEqual(track.toJSON())
      })
    })

    describe('with animation unknown', () => {
      it.each(['bounce', undefined])('it looks like carousel with %s', async (animation) => {
        await expectSameLook({ value: null, animation }, { value: null, animation: 'carousel' })
      })
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      describe.each(['Uploading', undefined])('with label %s', (label) => {
        beforeEach(async () => {
          await render(() => (
            <Progress value={60} label={label}>
              {{ label: () => <b>Slot</b> }}
            </Progress>
          ))
        })

        it('its content shows in the label, in place of the text', () => {
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        })

        it('it names the progress', () => {
          expect(one(ROOT)).toHaveAccessibleName('Slot')
        })
      })
    })

    describe('state of the progress', () => {
      it.each<ProgressState>([
        { value: 3, percent: 60, status: 'progressing', min: 0, max: 5 },
        { value: 5, percent: 100, status: 'complete', min: 0, max: 5 },
        { value: null, percent: null, status: 'indeterminate', min: 0, max: 5 },
      ])('it receives the state with value $value', async (state) => {
        const received: ProgressState[] = []
        await render(() => (
          <Progress value={state.value} max={5}>
            {{
              label: (props: ProgressState) => {
                received.push({ ...props })
                return 'Slot'
              },
            }}
          </Progress>
        ))
        expect(received.at(-1)).toEqual(state)
      })
    })
  })

  describe('Slot value', () => {
    describe('with value slot', () => {
      describe.each([true, undefined])('with showValue %s', (showValue) => {
        const received: ProgressValueState[] = []

        beforeEach(async () => {
          received.length = 0
          await render(() => (
            <Progress value={3} max={5} label="Uploading" showValue={showValue}>
              {{
                value: (props: ProgressValueState) => {
                  received.push({ ...props })
                  return <b>Slot</b>
                },
              }}
            </Progress>
          ))
        })

        it('its content shows in the value, in place of the formatted one', () => {
          expect(one(VALUE)!.innerHTML).toBe('<b>Slot</b>')
        })

        it('it receives the state of the progress and the formatted value', () => {
          expect(received.at(-1)).toEqual({
            value: 3,
            percent: 60,
            status: 'progressing',
            min: 0,
            max: 5,
            text: '60%',
          })
        })
      })
    })
  })
})
