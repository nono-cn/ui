import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon } from '@nono/ui'
import { IconRoot } from '@/components/Icon/anatomy'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'

const ROOT = '[data-ui="icon-root"]'

describe('Icon', () => {
  describe('Base', () => {
    describe('every icon', () => {
      beforeEach(async () => {
        await render(() => <Icon name="check" />)
      })

      it('it is IconRoot, an svg', () => {
        expect(received(ROOT, IconRoot)).toBeDefined()
        expect(one(ROOT)!.tagName).toBe('svg')
      })

      it('it is in a 24 by 24 box', () => {
        expect(one(ROOT)).toHaveAttribute('viewBox', '0 0 24 24')
      })

      it('it is outlined, not filled', () => {
        expect(one(ROOT)).toHaveAttribute('fill', 'none')
      })

      it('its lines are in its own text color', () => {
        expect(one(ROOT)).toHaveAttribute('stroke', 'currentColor')
      })

      it('its lines have round ends and joins', () => {
        expect(one(ROOT)).toHaveAttribute('stroke-linecap', 'round')
        expect(one(ROOT)).toHaveAttribute('stroke-linejoin', 'round')
      })

      it('it sits in a line of text, centered on it', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-block', verticalAlign: 'middle' })
      })

      it('it does not shrink', () => {
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })
    })
  })
})
