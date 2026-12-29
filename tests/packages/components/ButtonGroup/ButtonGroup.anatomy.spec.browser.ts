import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { buttonGroup } from '@/components/ButtonGroup/anatomy'

const markup = '<root>Copy</root>'

describe('ButtonGroup anatomy', () => {
  let view: ReturnType<typeof mount<typeof buttonGroup>>

  afterEach(() => {
    view.unmount()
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

  describe('Part root', () => {
    describe('every root part', () => {
      it('it is a group', () => {
        view = mount(buttonGroup, {}, markup)
        expect(view.root).toHaveAttribute('role', 'group')
      })
    })
  })
})
