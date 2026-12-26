import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { status } from '@/components/Status/anatomy'

const name = '<span id="status-name">Online</span>'

describe('Status anatomy', () => {
  let view: ReturnType<typeof mount<typeof status>>

  afterEach(() => {
    view.unmount()
  })

  describe('Prop root ariaLabel and ariaLabelledby', () => {
    describe('with root ariaLabel', () => {
      it.each([
        '<root aria-label="Online"></root>',
        '<root aria-label="Online" aria-labelledby=""></root>',
      ])('the root is an image named by it, not hidden, with %s', (markup) => {
        view = mount(status, {}, markup)
        expect(view.root).toHaveAttribute('role', 'img')
        expect(view.root).toHaveAttribute('aria-label', 'Online')
        expect(view.root).not.toHaveAttribute('aria-hidden')
      })
    })

    describe('with root ariaLabelledby', () => {
      it.each([
        '<root aria-labelledby="status-name"></root>',
        '<root aria-labelledby="status-name" aria-label=""></root>',
      ])('the root is an image named by that element, not hidden, with %s', (markup) => {
        view = mount(status, {}, `${markup}${name}`)
        expect(view.root).toHaveAttribute('role', 'img')
        expect(view.root).toHaveAttribute('aria-labelledby', 'status-name')
        expect(view.root).not.toHaveAttribute('aria-hidden')
      })
    })

    describe('without a name', () => {
      it.each(['<root></root>', '<root aria-label="" aria-labelledby=""></root>'])(
        'the root is hidden from screen readers, with no role or name, with %s',
        (markup) => {
          view = mount(status, {}, markup)
          expect(view.root).toHaveAttribute('aria-hidden', 'true')
          expect(view.root).not.toHaveAttribute('role')
          expect(view.root).not.toHaveAttribute('aria-label')
          expect(view.root).not.toHaveAttribute('aria-labelledby')
        },
      )
    })
  })

  describe('Prop root role and ariaHidden', () => {
    describe('with root role and ariaHidden, and a name', () => {
      it('the root is still an image, not hidden from screen readers', () => {
        view = mount(
          status,
          {},
          '<root role="status" aria-hidden="true" aria-label="Online"></root>',
        )
        expect(view.root).toHaveAttribute('role', 'img')
        expect(view.root).not.toHaveAttribute('aria-hidden')
      })
    })

    describe('with root role and ariaHidden, without a name', () => {
      it('the root still has no role and is still hidden from screen readers', () => {
        view = mount(status, {}, '<root role="status" aria-hidden="false"></root>')
        expect(view.root).not.toHaveAttribute('role')
        expect(view.root).toHaveAttribute('aria-hidden', 'true')
      })
    })
  })
})
