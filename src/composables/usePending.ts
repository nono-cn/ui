import { computed, onScopeDispose, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { useAnnouncer } from '@/composables/useAnnouncer'

export const pendingAnnounceDelay = 1000

export function usePending(
  pending: MaybeRefOrGetter<boolean>,
  announcement: MaybeRefOrGetter<string | undefined>,
) {
  const { polite } = useAnnouncer()
  let timer: ReturnType<typeof setTimeout> | undefined

  const cancel = () => clearTimeout(timer)

  const announce = () => {
    const message = toValue(announcement)
    if (message) polite(message)
  }

  watch(
    () => toValue(pending),
    (value) => {
      cancel()
      if (value) timer = setTimeout(announce, pendingAnnounceDelay)
    },
    { immediate: true },
  )

  onScopeDispose(cancel)

  return computed(() => (toValue(pending) ? { 'aria-busy': 'true', 'data-pending': '' } : {}))
}
