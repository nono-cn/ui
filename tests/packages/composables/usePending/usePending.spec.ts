import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { pendingAnnounceDelay, usePending } from '@/composables/usePending'

const polite = vi.fn()

vi.mock('@/composables/useAnnouncer', () => ({
  useAnnouncer: () => ({ polite }),
}))

function setup(initial: boolean) {
  const pending = ref(initial)
  const scope = effectScope()
  const attrs = scope.run(() => usePending(pending, () => 'pending-message'))!
  return { pending, scope, attrs }
}

describe('usePending', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    polite.mockClear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns aria-busy and data-pending only while pending', async () => {
    const { pending, attrs } = setup(false)
    expect(attrs.value).toEqual({})

    pending.value = true
    await nextTick()
    expect(attrs.value).toEqual({ 'aria-busy': 'true', 'data-pending': '' })

    pending.value = false
    await nextTick()
    expect(attrs.value).toEqual({})
  })

  it('announces the message once pending lasts the delay', () => {
    setup(true)

    vi.advanceTimersByTime(pendingAnnounceDelay - 1)
    expect(polite).not.toHaveBeenCalled()

    vi.advanceTimersByTime(1)
    expect(polite).toHaveBeenCalledExactlyOnceWith('pending-message')
  })

  it('does not announce when pending ends before the delay', async () => {
    const { pending } = setup(true)

    pending.value = false
    await nextTick()
    vi.advanceTimersByTime(pendingAnnounceDelay)

    expect(polite).not.toHaveBeenCalled()
  })

  it.each([undefined, ''])('does not announce without a message (%j)', (message) => {
    const pending = ref(true)
    effectScope().run(() => usePending(pending, () => message))

    vi.advanceTimersByTime(pendingAnnounceDelay)

    expect(polite).not.toHaveBeenCalled()
  })

  it('does not announce once its scope is disposed', () => {
    const { scope } = setup(true)

    scope.stop()
    vi.advanceTimersByTime(pendingAnnounceDelay)

    expect(polite).not.toHaveBeenCalled()
  })
})
