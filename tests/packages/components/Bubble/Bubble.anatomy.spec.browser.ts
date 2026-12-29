import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { bubble } from '@/components/Bubble/anatomy'

const bare = '<root><content>Hello</content><reactions>2</reactions></root>'
const marked =
  '<root align="end"><content>Hello</content><reactions side="top" align="start">2</reactions></root>'

describe('Bubble anatomy', () => {
  let view: ReturnType<typeof mount<typeof bubble>>

  afterEach(() => {
    view.unmount()
  })

  describe('Part root', () => {
    describe('with align end', () => {
      it('the root is marked as end', () => {
        view = mount(bubble, {}, marked)
        expect(view.root).toHaveAttribute('data-align', 'end')
      })
    })

    describe('without align', () => {
      it('the root is marked as start', () => {
        view = mount(bubble, {}, bare)
        expect(view.root).toHaveAttribute('data-align', 'start')
      })
    })
  })

  describe('Part reactions', () => {
    describe('with side top', () => {
      it('the reactions are marked as top', () => {
        view = mount(bubble, {}, marked)
        expect(view.part('reactions')).toHaveAttribute('data-side', 'top')
      })
    })

    describe('without side', () => {
      it('the reactions are marked as bottom', () => {
        view = mount(bubble, {}, bare)
        expect(view.part('reactions')).toHaveAttribute('data-side', 'bottom')
      })
    })

    describe('with align start', () => {
      it('the reactions are marked as start', () => {
        view = mount(bubble, {}, marked)
        expect(view.part('reactions')).toHaveAttribute('data-align', 'start')
      })
    })

    describe('without align', () => {
      it('the reactions are marked as end', () => {
        view = mount(bubble, {}, bare)
        expect(view.part('reactions')).toHaveAttribute('data-align', 'end')
      })
    })
  })
})
