import { partAttrs } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
import { bubble } from '@/components/Bubble/anatomy'

const createBubble = () => bubble({ id: 'bubble' })

describe('bubble anatomy', () => {
  describe('root', () => {
    it('is at the start by default', () => {
      const attrs = partAttrs(createBubble().part('root', {}))

      expect(attrs['data-align']).toBe('start')
    })
  })

  describe('reactions', () => {
    it('are at the end of the bottom edge by default', () => {
      const attrs = partAttrs(createBubble().part('reactions', {}))

      expect(attrs['data-side']).toBe('bottom')
      expect(attrs['data-align']).toBe('end')
    })
  })
})
