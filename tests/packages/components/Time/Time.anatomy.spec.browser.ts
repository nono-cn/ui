import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { time } from '@/components/Time/anatomy'

const markup = '<root></root>'

describe('Time anatomy', () => {
  let view: ReturnType<typeof mount<typeof time>>

  afterEach(() => {
    view.unmount()
  })

  describe('Prop iso', () => {
    describe('with iso', () => {
      it("the root's datetime is the iso", () => {
        view = mount(time, { iso: '2026-04-22T08:30:00.000Z' }, markup)
        expect(view.root).toHaveAttribute('datetime', '2026-04-22T08:30:00.000Z')
      })
    })

    describe('without iso', () => {
      it('the root has no datetime attribute', () => {
        view = mount(time, {}, markup)
        expect(view.root).not.toHaveAttribute('datetime')
      })
    })
  })

  describe('Prop formatted', () => {
    describe('with formatted', () => {
      it("the formatted of the root's state is the text", () => {
        view = mount(time, { formatted: 'April 22, 2026' }, markup)
        expect(view.state.formatted).toBe('April 22, 2026')
      })
    })

    describe('without formatted', () => {
      it("the formatted of the root's state is an empty text", () => {
        view = mount(time, {}, markup)
        expect(view.state.formatted).toBe('')
      })
    })
  })
})
