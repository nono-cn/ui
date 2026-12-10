import { partAttrs } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
import { status } from '@/components/Status/anatomy'

const rootAttrs = (props: { ariaLabel?: string; ariaLabelledby?: string }) =>
  partAttrs(status({ id: 'status' }).part('root', props))

describe('status anatomy', () => {
  describe('root', () => {
    it('is hidden without a label', () => {
      const attrs = rootAttrs({})

      expect(attrs['aria-hidden']).toBe('true')
      expect(attrs.role).toBeUndefined()
    })

    it.each([
      ['aria-label', { ariaLabel: 'Done' }, 'Done'],
      ['aria-labelledby', { ariaLabelledby: 'label' }, 'label'],
    ])('is an image named by %s', (attribute, props, value) => {
      const attrs = rootAttrs(props)

      expect(attrs.role).toBe('img')
      expect(attrs['aria-hidden']).toBeUndefined()
      expect(attrs[attribute]).toBe(value)
    })
  })
})
