import {
  createChange,
  createController,
  createRovingFocus,
  definePrimitive,
  idPart,
  type ChangeDetails,
  type PrimitiveOptions,
} from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'
import { stepperDefaults } from '@/components/Stepper/constants'
import type { StepperOrientation, StepperStepState } from '@/components/Stepper/types'

export type StepperValueChangeReason = 'item-press' | 'imperative'

type Cause = { reason?: StepperValueChangeReason; event?: Event }

export type StepperController = {
  getValue: () => string | null
  setValue: (value: string, cause?: Cause) => boolean
  next: (cause?: Cause) => boolean
  prev: (cause?: Cause) => boolean
  hasNext: () => boolean
  hasPrev: () => boolean
  focus: () => void
}

export function createStepperController() {
  return createController<StepperController>()
}

export interface StepperStep {
  value: string
  disabled?: boolean
}

export type StepperOptions = {
  steps?: StepperStep[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, details: ChangeDetails<StepperValueChangeReason>) => void
  orientation?: StepperOrientation
  linear?: boolean
  controller?: StepperController
} & PrimitiveOptions

type Steps = { steps: StepperStep[]; value: string | null; linear: boolean }

function indexOf({ steps }: Steps, value: string | null) {
  return steps.findIndex((step) => step.value === value)
}

function enabledFrom(steps: StepperStep[], from: number, direction: 1 | -1) {
  for (let index = from + direction; index >= 0 && index < steps.length; index += direction) {
    if (!steps[index]!.disabled) return index
  }
  return -1
}

function stepState(state: Steps, value: string | null): StepperStepState {
  const index = indexOf(state, value)
  const current = indexOf(state, state.value)
  if (current < 0 || index > current) return 'upcoming'
  return index < current ? 'complete' : 'current'
}

function reachable(state: Steps, value: string | null) {
  const index = indexOf(state, value)
  if (index < 0 || state.steps[index]!.disabled) return false
  if (!state.linear) return true
  const current = indexOf(state, state.value)
  return index <= current || index === enabledFrom(state.steps, current, 1)
}

function stopValue(state: Steps) {
  if (indexOf(state, state.value) >= 0) return state.value
  return state.steps[enabledFrom(state.steps, -1, 1)]?.value ?? null
}

function triggerId(id: string, key: string) {
  return `${id}-trigger-${idPart(key)}`
}

function stateAttrs(state: Steps, key: string) {
  return { 'data-state': stepState(state, key) }
}

export const stepper = definePrimitive({
  name: 'stepper',
  options: {
    steps: 'value',
    value: 'string',
    defaultValue: 'string',
    onValueChange: 'callback',
    orientation: 'string',
    linear: 'boolean',
    controller: 'value',
  },
  state: (options: StepperOptions) => {
    const steps = options.steps ?? []
    return {
      steps,
      value:
        options.value ??
        options.defaultValue ??
        steps[enabledFrom(steps, -1, 1)]?.value ??
        (null as string | null),
      orientation: options.orientation ?? stepperDefaults.orientation,
      linear: options.linear ?? stepperDefaults.linear,
      focused: null as string | null,
    }
  },
  sync: (options) => ({
    steps: options.steps ?? [],
    orientation: options.orientation ?? stepperDefaults.orientation,
    linear: options.linear ?? stepperDefaults.linear,
    ...(options.value === undefined ? {} : { value: options.value }),
  }),
  api: (context) => {
    const { store } = context
    const change = createChange(context)
    const roving = createRovingFocus(context, {
      slot: 'trigger',
      key: 'focused',
      remember: false,
      orientation: () => store.get().orientation,
      disabled: (item) => !reachable(store.get(), item.key),
      preferred: (item) => item.key === store.get().value,
      claims: (state, item) => item.key === stopValue(state),
    })

    function setValue(value: string, { reason = 'imperative', event }: Cause = {}) {
      const state = store.get()
      if (value === state.value || !reachable(state, value)) return false
      return change('value', value, { reason, event })
    }

    function sibling(direction: 1 | -1) {
      const state = store.get()
      return state.steps[enabledFrom(state.steps, indexOf(state, state.value), direction)]
    }

    function move(direction: 1 | -1, cause?: Cause) {
      const step = sibling(direction)
      return step ? setValue(step.value, cause) : false
    }

    return {
      roving,
      getValue: () => store.get().value,
      setValue,
      next: (cause?: Cause) => move(1, cause),
      prev: (cause?: Cause) => move(-1, cause),
      hasNext: () => Boolean(sibling(1)),
      hasPrev: () => Boolean(sibling(-1)),
      focus: () => roving.focus(stopValue(store.get()) ?? undefined),
    }
  },
  slots: (slot) => ({
    root: slot({
      state: (state) => ({
        value: state.value,
        states: state.steps.map((step) => stepState(state, step.value)),
        hasNext: enabledFrom(state.steps, indexOf(state, state.value), 1) >= 0,
        hasPrev: enabledFrom(state.steps, indexOf(state, state.value), -1) >= 0,
      }),
      attrs: (state) => ({ 'data-orientation': state.orientation }),
    }),
    list: slot({
      attrs: (state) => ({ 'data-orientation': state.orientation }),
    }),
    item: slot<{ value: string }>({
      props: { value: 'string' },
      attrs: (state, part) => stateAttrs(state, part.key),
    }),
    trigger: slot<{ value?: string }>({
      props: { value: { kind: 'string', from: 'item', required: true } },
      role: 'button',
      focus: 'roving',
      press: ({ api, key }, event) => api.setValue(key, { reason: 'item-press', event }),
      keys: (state) =>
        state.orientation === 'vertical'
          ? ['ArrowUp', 'ArrowDown', 'Home', 'End']
          : ['ArrowLeft', 'ArrowRight', 'Home', 'End'],
      on: {
        keydown: (event, { el, api }) => {
          if (el) api.roving.keydown(event as KeyboardEvent, el)
        },
      },
      attrs: (state, part) => ({
        ...stateAttrs(state, part.key),
        type: 'button',
        id: triggerId(part.id, part.key),
        tabindex: part.api.roving.tabIndex(state, part),
        'aria-current': state.value === part.key ? 'step' : undefined,
        'aria-disabled': reachable(state, part.key) ? undefined : 'true',
      }),
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
    indicator: slot<{ value?: string }>({
      props: { value: { kind: 'string', from: 'item', required: true } },
      attrs: (state, part) => ({ ...stateAttrs(state, part.key), 'aria-hidden': 'true' }),
    }),
    title: slot<{ value?: string }>({
      props: { value: { kind: 'string', from: 'item', required: true } },
      attrs: (state, part) => stateAttrs(state, part.key),
    }),
    description: slot<{ value?: string }>({
      props: { value: { kind: 'string', from: 'item', required: true } },
      attrs: (state, part) => stateAttrs(state, part.key),
    }),
    separator: slot<{ value?: string }>({
      props: { value: { kind: 'string', from: 'item', required: true } },
      attrs: (state, part) => ({
        ...stateAttrs(state, part.key),
        'data-orientation': state.orientation,
        'aria-hidden': 'true',
      }),
    }),
    panel: slot<{ value: string; keepMounted?: boolean }>({
      props: { value: 'string', keepMounted: 'boolean' },
      present: (state, { key, props }) => Boolean(props.keepMounted) || state.value === key,
      role: 'group',
      attrs: (state, part) => ({
        ...stateAttrs(state, part.key),
        'aria-labelledby': triggerId(part.id, part.key),
        hidden: state.value === part.key ? undefined : '',
      }),
    }),
  }),
  agent: { actions: ['setValue', 'next', 'prev'] },
})

const parts = createParts(stepper, {
  root: 'div',
  list: 'ol',
  item: 'li',
  trigger: 'button',
  indicator: 'span',
  title: 'span',
  description: 'span',
  separator: 'div',
  panel: 'div',
})

const StepperRoot = parts.Root
const StepperList = parts.List
const StepperItemPart = parts.Item
const StepperTrigger = parts.Trigger
const StepperIndicator = parts.Indicator
const StepperTitle = parts.Title
const StepperDescription = parts.Description
const StepperSeparator = parts.Separator
const StepperPanel = parts.Panel

export {
  StepperRoot,
  StepperList,
  StepperItemPart,
  StepperTrigger,
  StepperIndicator,
  StepperTitle,
  StepperDescription,
  StepperSeparator,
  StepperPanel,
}
