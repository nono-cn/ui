import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import { chip } from '@/components/Chip/anatomy'

const markup = '<root><content>Avatar</content><indicator>3</indicator></root>'

describe('Chip anatomy', () => {
  let view: ReturnType<typeof mount<typeof chip>>

  afterEach(() => {
    view.unmount()
  })

  describe('Prop show', () => {
    describe('with show', () => {
      it.each([true, undefined])('the indicator is in the page with %s', (show) => {
        view = mount(chip, { show }, markup)
        expect(view.part('indicator')!.isConnected).toBe(true)
      })
    })

    describe('without show', () => {
      beforeEach(() => {
        view = mount(chip, { show: false }, markup)
      })

      it('the indicator is not in the page', () => {
        expect(view.part('indicator')!.isConnected).toBe(false)
      })

      it('the root and the content are in the page', () => {
        expect(view.part('root')!.isConnected).toBe(true)
        expect(view.part('content')!.isConnected).toBe(true)
      })
    })
  })
})
