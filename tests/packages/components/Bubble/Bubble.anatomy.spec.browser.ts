import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { bubble } from '@/components/Bubble/anatomy'

describe('Bubble anatomy', () => {
  let view: ReturnType<typeof mount<typeof bubble>>

  const render = (html: string) => {
    view = mount(bubble, {}, html)
  }

  afterEach(() => {
    view.unmount()
  })

  describe('Part root', () => {
    describe('with align end', () => {
      it('the root is marked as end', () => {
        render('<root align="end">Hello</root>')
        expect(view.root).toHaveAttribute('data-align', 'end')
      })
    })

    describe('without align', () => {
      it('the root is marked as start', () => {
        render('<root>Hello</root>')
        expect(view.root).toHaveAttribute('data-align', 'start')
      })
    })
  })

  describe('Part reactions', () => {
    describe('with side top', () => {
      it('the reactions are marked as top', () => {
        render('<root><reactions side="top">2</reactions></root>')
        expect(view.part('reactions')).toHaveAttribute('data-side', 'top')
      })
    })

    describe('without side', () => {
      it('the reactions are marked as bottom', () => {
        render('<root><reactions>2</reactions></root>')
        expect(view.part('reactions')).toHaveAttribute('data-side', 'bottom')
      })
    })

    describe('with align start', () => {
      it('the reactions are marked as start', () => {
        render('<root align="end"><reactions align="start">2</reactions></root>')
        expect(view.part('reactions')).toHaveAttribute('data-align', 'start')
      })
    })

    describe('without align', () => {
      it('the reactions are marked as end', () => {
        render('<root><reactions>2</reactions></root>')
        expect(view.part('reactions')).toHaveAttribute('data-align', 'end')
      })
    })
  })
})
