import { mount, partAttrs, partPresent } from '@ui-sdk/core/testing'
import { describe, expect, it, vi } from 'vitest'
import { alert, type AlertOptions } from '@/components/Alert/anatomy'

const createAlert = (options: AlertOptions = {}) => alert({ id: 'alert', ...options })

describe('alert anatomy', () => {
  describe('root', () => {
    it('is an alert by default', () => {
      expect(partAttrs(createAlert().part('root', {})).role).toBe('alert')
    })

    it('takes the role it is given', () => {
      expect(partAttrs(createAlert().part('root', { role: 'status' })).role).toBe('status')
    })

    it('is open by default', () => {
      const instance = createAlert()
      const root = instance.part('root', {})

      expect(instance.get().open).toBe(true)
      expect(partPresent(root)).toBe(true)
      expect(partAttrs(root)['data-open']).toBeDefined()
      expect(partAttrs(root)['data-closed']).toBeUndefined()
    })

    it('starts closed with defaultOpen false', () => {
      const instance = createAlert({ defaultOpen: false })

      expect(instance.get().open).toBe(false)
      expect(partPresent(instance.part('root', {}))).toBe(false)
    })

    it('stays while it exits', () => {
      const instance = createAlert()

      instance.api.close()
      const root = instance.part('root', {})

      expect(instance.get().exiting).toBe(true)
      expect(partPresent(root)).toBe(true)
      expect(partAttrs(root)['data-closed']).toBeDefined()
      expect(partAttrs(root)['data-open']).toBeUndefined()
    })

    it('is removed when its exit ends', async () => {
      const mounted = mount(alert, {}, '<root>Saved</root>')

      mounted.api.close()
      await mounted.settle()

      expect(mounted.state.exiting).toBe(false)
      expect(mounted.part('root')).toBeUndefined()
      mounted.unmount()
    })
  })

  describe('api', () => {
    it('closes as imperative by default', () => {
      const onOpenChange = vi.fn()
      const instance = createAlert({ onOpenChange })

      expect(instance.api.close()).toBe(true)
      expect(instance.api.isOpen()).toBe(false)
      expect(onOpenChange).toHaveBeenCalledOnce()
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: 'imperative' }),
      )
    })

    it('reports the reason of a close', () => {
      const onOpenChange = vi.fn()
      const instance = createAlert({ onOpenChange })

      instance.api.close({ reason: 'close-press' })

      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: 'close-press' }),
      )
    })

    it('opens again after a close', () => {
      const onOpenChange = vi.fn()
      const instance = createAlert({ defaultOpen: false, onOpenChange })

      expect(instance.api.open()).toBe(true)
      expect(instance.api.isOpen()).toBe(true)
      expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'imperative' }))
    })

    it('does nothing when the state does not change', () => {
      const onOpenChange = vi.fn()
      const instance = createAlert({ onOpenChange })

      expect(instance.api.open()).toBe(false)
      expect(instance.api.setOpen(true)).toBe(false)
      expect(onOpenChange).not.toHaveBeenCalled()
    })
  })

  describe('open option', () => {
    it('is followed without a change', () => {
      const onOpenChange = vi.fn()
      const instance = createAlert({ open: true, onOpenChange })

      instance.setOptions({ id: 'alert', open: false, onOpenChange })

      expect(instance.get().open).toBe(false)
      expect(onOpenChange).not.toHaveBeenCalled()
    })
  })
})
