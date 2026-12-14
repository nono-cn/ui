import {
  animateOut,
  createChange,
  createController,
  definePrimitive,
  openAttrs,
  type ChangeDetails,
  type PrimitiveOptions,
} from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export type AlertOpenChangeReason = 'close-press' | 'imperative'

type Cause = { reason?: AlertOpenChangeReason; event?: Event }

export type AlertController = {
  isOpen: () => boolean
  setOpen: (open: boolean, cause?: Cause) => boolean
  open: (cause?: Cause) => boolean
  close: (cause?: Cause) => boolean
}

export function createAlertController() {
  return createController<AlertController>()
}

export type AlertFinalFocus = 'none' | string | HTMLElement | (() => HTMLElement | null | undefined)

export type AlertOptions = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean, details: ChangeDetails<AlertOpenChangeReason>) => void
  finalFocus?: AlertFinalFocus
  controller?: AlertController
} & PrimitiveOptions

function resolveFinalFocus(target: AlertFinalFocus | undefined, from: HTMLElement) {
  if (target === undefined || target === 'none') return undefined
  if (typeof target === 'function') return target()
  if (typeof target === 'string') return from.ownerDocument.querySelector<HTMLElement>(target)
  return target
}

export const alert = definePrimitive({
  name: 'alert',
  options: {
    open: 'boolean',
    defaultOpen: 'boolean',
    onOpenChange: 'callback',
    finalFocus: 'value',
    controller: 'value',
  },
  state: (options: AlertOptions) => ({
    open: options.open ?? options.defaultOpen ?? true,
    finalFocus: options.finalFocus,
    exiting: false,
  }),
  sync: (options) => ({
    finalFocus: options.finalFocus,
    ...(options.open === undefined ? {} : { open: options.open }),
  }),
  api(context) {
    const { store } = context
    const change = createChange(context)

    let previous = store.get().open
    store.subscribe(() => {
      const { open } = store.get()
      if (open === previous) return
      previous = open
      store.set({ exiting: !open })
    })

    function setOpen(open: boolean, { reason = 'imperative', event }: Cause = {}) {
      if (store.get().open === open) return false
      return change('open', open, { reason, event })
    }

    return {
      isOpen: () => store.get().open,
      setOpen,
      open: (cause?: Cause) => setOpen(true, cause),
      close: (cause?: Cause) => setOpen(false, cause),
    }
  },
  slots: (slot) => ({
    root: slot<{ role?: string }>({
      props: { role: 'string' },
      present: (state) => state.open || state.exiting,
      state: (state) => ({ open: state.open }),
      attrs: (state, { props }) => ({ role: props.role ?? 'alert', ...openAttrs(state.open) }),
      bind(el, { store }) {
        let stop: (() => void) | undefined
        const unsubscribe = store.subscribe(() => {
          if (!store.get().exiting || stop) return
          // animateOut makes the root inert, which drops focus to the page, so move it first.
          if (el.contains(el.ownerDocument.activeElement)) {
            resolveFinalFocus(store.get().finalFocus, el)?.focus()
          }
          stop = animateOut(el, () => {
            stop = undefined
            store.set({ exiting: false })
          })
        })
        return () => {
          stop?.()
          unsubscribe()
        }
      },
    }),
    title: slot({}),
    description: slot({}),
    action: slot({}),
  }),
  agent: { actions: ['close'] },
})

const parts = createParts(alert, {
  root: 'div',
  title: 'div',
  description: 'div',
  action: 'div',
})

const AlertRoot = parts.Root
const AlertTitle = parts.Title
const AlertDescription = parts.Description
const AlertAction = parts.Action

export { AlertRoot, AlertTitle, AlertDescription, AlertAction }
