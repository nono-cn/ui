import { getCurrentInstance, onMounted } from 'vue'
import { announce, prepareAnnouncements, type AnnouncePriority } from '@ui-sdk/core'

export interface AnnouncerContext {
  announce: (message: string, priority?: AnnouncePriority) => void
  polite: (message: string) => void
  assertive: (message: string) => void
}

export function useAnnouncer(): AnnouncerContext {
  /* Some screen readers skip the first change of a live region created at that moment. */
  if (getCurrentInstance()) onMounted(() => prepareAnnouncements(document))

  return {
    announce: (message, priority = 'polite') => announce(message, { priority }),
    polite: (message) => announce(message),
    assertive: (message) => announce(message, { priority: 'assertive' }),
  }
}
