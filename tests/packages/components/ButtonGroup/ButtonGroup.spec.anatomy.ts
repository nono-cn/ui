import { partAttrs, partState } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
import { buttonGroup, type ButtonGroupOptions } from '@/components/ButtonGroup/anatomy'

const createButtonGroup = (options: ButtonGroupOptions = {}) =>
  buttonGroup({ id: 'button-group', ...options })

describe('buttonGroup anatomy', () => {
  describe('root', () => {
    it('is a group', () => {
      const attrs = partAttrs(createButtonGroup().part('root', {}))

      expect(attrs.role).toBe('group')
    })

    it('is horizontal by default', () => {
      const root = createButtonGroup().part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('horizontal')
      expect(partState(root).orientation).toBe('horizontal')
    })

    it('takes the orientation option', () => {
      const root = createButtonGroup({ orientation: 'vertical' }).part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('vertical')
      expect(partState(root).orientation).toBe('vertical')
    })

    it('follows the orientation option when it changes', () => {
      const instance = createButtonGroup({ orientation: 'horizontal' })

      instance.setOptions({ id: 'button-group', orientation: 'vertical' })
      const root = instance.part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('vertical')
      expect(partState(root).orientation).toBe('vertical')
    })

    it('goes back to horizontal when the orientation option is removed', () => {
      const instance = createButtonGroup({ orientation: 'vertical' })

      instance.setOptions({ id: 'button-group' })
      const root = instance.part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('horizontal')
      expect(partState(root).orientation).toBe('horizontal')
    })
  })
})
