import { afterEach, beforeEach, describe, expect, it } from 'vitest'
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

  describe('Base', () => {
    describe('every bubble', () => {
      beforeEach(() => {
        view = mount(bubble, {}, bare)
      })

      it('the root is marked with its align', () => {
        expect(view.root).toHaveAttribute('data-align')
      })

      it('the reactions are marked with their side', () => {
        expect(view.part('reactions')).toHaveAttribute('data-side')
      })

      it('the reactions are marked with their align', () => {
        expect(view.part('reactions')).toHaveAttribute('data-align')
      })
    })
  })

  describe('Prop root align', () => {
    describe('with root align end', () => {
      it('the root is marked as end', () => {
        view = mount(bubble, {}, marked)
        expect(view.root).toHaveAttribute('data-align', 'end')
      })
    })

    describe('without root align', () => {
      it('the root is marked as start', () => {
        view = mount(bubble, {}, bare)
        expect(view.root).toHaveAttribute('data-align', 'start')
      })
    })
  })

  describe('Prop reactions side', () => {
    describe('with reactions side top', () => {
      it('the reactions are marked as top', () => {
        view = mount(bubble, {}, marked)
        expect(view.part('reactions')).toHaveAttribute('data-side', 'top')
      })
    })

    describe('without reactions side', () => {
      it('the reactions are marked as bottom', () => {
        view = mount(bubble, {}, bare)
        expect(view.part('reactions')).toHaveAttribute('data-side', 'bottom')
      })
    })
  })

  describe('Prop reactions align', () => {
    describe('with reactions align start', () => {
      it('the reactions are marked as start', () => {
        view = mount(bubble, {}, marked)
        expect(view.part('reactions')).toHaveAttribute('data-align', 'start')
      })
    })

    describe('without reactions align', () => {
      it('the reactions are marked as end', () => {
        view = mount(bubble, {}, bare)
        expect(view.part('reactions')).toHaveAttribute('data-align', 'end')
      })
    })
  })
})
