import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { buttonGroup } from '@/components/ButtonGroup/anatomy'

const markup = '<root>Copy</root>'

describe('ButtonGroup anatomy', () => {
  let view: ReturnType<typeof mount<typeof buttonGroup>>

  afterEach(() => {
    view.unmount()
  })

  describe('Base', () => {
    describe('every button group', () => {
      beforeEach(() => {
        view = mount(buttonGroup, {}, markup)
      })

      it('it is a group', () => {
        expect(view.root).toHaveAttribute('role', 'group')
      })

      it('it is marked with its orientation', () => {
        expect(view.root).toHaveAttribute('data-orientation')
      })
    })
  })

  describe('Prop orientation', () => {
    describe('with orientation vertical', () => {
      it('the root is marked as vertical', () => {
        view = mount(buttonGroup, { orientation: 'vertical' }, markup)
        expect(view.root).toHaveAttribute('data-orientation', 'vertical')
      })
    })

    describe('without orientation', () => {
      it('the root is marked as horizontal', () => {
        view = mount(buttonGroup, {}, markup)
        expect(view.root).toHaveAttribute('data-orientation', 'horizontal')
      })
    })
  })
})
