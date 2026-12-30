import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { announcement } from '@/components/Announcement/anatomy'

describe('Announcement anatomy', () => {
  let view: ReturnType<typeof mount<typeof announcement>>

  const render = (html: string) => {
    view = mount(announcement, {}, html)
  }

  afterEach(() => {
    view.unmount()
  })

  describe('Part root', () => {
    describe('with role alert', () => {
      it('it is announced at once', () => {
        render('<root role="alert">Payment failed</root>')
        expect(view.root).toHaveAttribute('role', 'alert')
      })
    })

    describe('with role empty', () => {
      it('it has no role attribute', () => {
        render('<root role="">Dark mode is here</root>')
        expect(view.root).not.toHaveAttribute('role')
      })
    })

    describe('without role', () => {
      it('it is announced as a status', () => {
        render('<root>Dark mode is here</root>')
        expect(view.root).toHaveAttribute('role', 'status')
      })
    })
  })
})
