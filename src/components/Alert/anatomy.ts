import {
  createChange,
  createController,
  definePrimitive,
  type ChangeDetails,
  type ChangeOptions,
  type PrimitiveOptions,
} from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export type AlertOpenChangeReason = 'close-press' | 'imperative'

type Cause = ChangeOptions<AlertOpenChangeReason>

export type AlertController = {
  open: (cause?: Cause) => boolean
  close: (cause?: Cause) => boolean
  toggle: (cause?: Cause) => boolean
  focus: () => void
}

export function createAlertController() {
  return createController<AlertController>()
}

export type AlertFinalFocus = 'none' | string | HTMLElement | (() => HTMLElement | null | undefined)

export type AlertOptions = {
  defaultOpen?: boolean
  onOpenChange?: (open: boolean, details: ChangeDetails<AlertOpenChangeReason>) => void
  finalFocus?: AlertFinalFocus
  controller?: AlertController
} & PrimitiveOptions

function resolveFinalFocus(target: AlertFinalFocus | undefined, page: Document) {
  if (target === undefined || target === 'none') return undefined
  if (typeof target === 'function') return target()
  if (typeof target === 'string') return page.querySelector<HTMLElement>(target)
  return target
}

export const alert = definePrimitive({
  name: 'alert',
  options: {
    defaultOpen: 'boolean',
    onOpenChange: 'callback',
    finalFocus: 'value',
    controller: 'value',
  },
  state: (options: AlertOptions) => ({ open: options.defaultOpen ?? true }),
  api(context) {
    const { store, options, element } = context
    const change = createChange(context)

    function setOpen(open: boolean, { reason = 'imperative', event }: Cause = {}) {
      if (store.get().open === open) return false
      const root = element('root')
      const hadFocus = root?.contains(root.ownerDocument.activeElement)
      if (!change('open', open, { reason, event })) return false
      if (root && hadFocus) resolveFinalFocus(options().finalFocus, root.ownerDocument)?.focus()
      return true
    }

    return {
      open: (cause?: Cause) => setOpen(true, cause),
      close: (cause?: Cause) => setOpen(false, cause),
      toggle: (cause?: Cause) => setOpen(!store.get().open, cause),
      focus: () => element('close')?.focus(),
    }
  },
  slots: (slot) => ({
    root: slot<{ role?: string }>({
      props: { role: 'string' },
      present: (state) => state.open,
      attrs: (_, { props }) => ({ role: props.role ?? 'alert' }),
    }),
    title: slot({}),
    description: slot({}),
    action: slot({}),
    close: slot({
      attrs: () => ({ type: 'button' }),
      press: ({ api }, event) => api.close({ reason: 'close-press', event }),
    }),
  }),
  agent: { actions: ['close'] },
})

const parts = createParts(alert, {
  root: 'div',
  title: 'div',
  description: 'div',
  action: 'div',
  close: 'button',
})

const AlertRoot = parts.Root
const AlertTitle = parts.Title
const AlertDescription = parts.Description
const AlertAction = parts.Action
const AlertClose = parts.Close

export { AlertRoot, AlertTitle, AlertDescription, AlertAction, AlertClose }
