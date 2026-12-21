<script setup lang="ts">
import { Check, Clipboard, RotateCcw } from 'lucide'
import { computed, h, onBeforeUnmount, reactive, ref } from 'vue'
import type {
  ComponentDocConfig,
  ComponentExampleConfig,
  ExampleProps,
  ExampleSlotContent,
  ExampleState,
  ExampleValue,
} from '@docs/config/component-docs'
import { runtimeValue, sourceOf } from '@docs/config/component-docs'
import DocsIcon from '@docs/components/DocsIcon.vue'
import ExampleSelectControl from '@docs/components/controls/ExampleSelectControl.vue'

const props = defineProps<{
  component: ComponentDocConfig
  example: ComponentExampleConfig
}>()

const controls = computed(() => props.example.controls ?? [])

function initialState(): ExampleState {
  return Object.fromEntries(controls.value.map((control) => [control.key, control.default]))
}

const state = reactive<ExampleState>(initialState())
const exampleProps = computed(() => props.example.props(state))
const handlers = computed(() => props.example.handlers ?? [])

function isCallbackProp(event: string) {
  return /^on[A-Z]/.test(event)
}

function listenerKey(event: string) {
  return isCallbackProp(event) ? event : `on${event[0]!.toUpperCase()}${event.slice(1)}`
}

function listenerAttribute(event: string) {
  if (!isCallbackProp(event)) return `@${event}`
  return `:${event.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`
}

const exampleBindings = computed(() => ({
  ...(runtimeValue(exampleProps.value) as ExampleProps),
  ...Object.fromEntries(handlers.value.map(({ event, handler }) => [listenerKey(event), handler])),
}))
const slots = computed<ExampleSlotContent[]>(() => {
  const slot = props.example.slot ?? props.component.slot
  return slot ? [slot].flat() : []
})
function slotsOf(contents: ExampleSlotContent[]) {
  const names = [...new Set(contents.map((content) => content.slot ?? 'default'))]
  return Object.fromEntries(
    names.map((slot) => [
      slot,
      (slotProps: Record<string, unknown> = {}) =>
        contents
          .filter((content) => (content.slot ?? 'default') === slot)
          .map((content) =>
            'text' in content
              ? content.text
              : h(
                  content.component,
                  {
                    ...(runtimeValue(content.props) as ExampleProps),
                    ...Object.fromEntries(
                      (content.listeners ?? []).map(({ event, handler }) => [
                        `on${event[0]!.toUpperCase()}${event.slice(1)}`,
                        () => handler(slotProps),
                      ]),
                    ),
                  },
                  content.children ? slotsOf(content.children) : undefined,
                ),
          ),
    ]),
  )
}
const ExamplePreview = () =>
  h(props.component.component, exampleBindings.value, slotsOf(slots.value))
const visibleControls = computed(() =>
  controls.value.filter((control) => control.visible?.(state) ?? true),
)
function keyOf(key: string) {
  return /^[A-Za-z_$][\w$]*$/.test(key) ? key : `'${key}'`
}

function literalOf(value: ExampleValue, indent = '  '): string {
  const source = sourceOf(value)
  if (source !== undefined) return source
  if (typeof value === 'string') return `'${value}'`
  if (typeof value === 'function') return `() => (${literalOf(value(), indent)})`
  if (Array.isArray(value)) {
    if (!value.some((item) => typeof item === 'object')) {
      return `[${value.map((item) => literalOf(item, indent)).join(', ')}]`
    }
    const inner = `${indent}  `
    const items = value.map((item) => `\n${inner}${literalOf(item, inner)},`)
    return `[${items.join('')}\n${indent}]`
  }
  if (typeof value !== 'object') return String(value)
  const entries = Object.entries(value).map(
    ([key, item]) => `${keyOf(key)}: ${literalOf(item, indent)}`,
  )
  return `{ ${entries.join(', ')} }`
}

function attributesOf(values: ExampleProps) {
  return Object.entries(values)
    .map(([key, value]) =>
      typeof value === 'string' ? ` ${key}="${value}"` : ` :${key}="${literalOf(value)}"`,
    )
    .join('')
}

const code = computed(() => {
  const name = props.component.title
  const attributes = attributesOf(exampleProps.value)
  const listeners = handlers.value
    .map(({ event, name: handler }) => ` ${listenerAttribute(event)}="${handler}"`)
    .join('')
  const sources = handlers.value.map(({ source }) => `\n${source}\n`).join('')
  const namesOf = (contents: ExampleSlotContent[]): string[] =>
    contents.flatMap((content) =>
      'name' in content && typeof content.component !== 'string'
        ? [content.name, ...namesOf(content.children ?? [])]
        : [],
    )
  const imports = [...new Set([name, ...namesOf(slots.value)])].sort().join(', ')
  const childrenOf = (contents: ExampleSlotContent[], indent: string): string => {
    const groups = new Map<string, ExampleSlotContent[]>()
    for (const content of contents) {
      const slot = content.slot || 'default'
      groups.set(slot, [...(groups.get(slot) ?? []), content])
    }
    return [...groups]
      .map(([slot, items]) => {
        const used = [
          ...new Set(items.flatMap((item) => ('slotProps' in item ? (item.slotProps ?? []) : []))),
        ]
        if (slot === 'default' && !used.length) {
          return items.map((item) => markupOf(item, indent)).join('')
        }
        const binding = used.length ? `="{ ${used.join(', ')} }"` : ''
        return `\n${indent}<template #${slot}${binding}>${items.map((item) => markupOf(item, `${indent}  `)).join('')}\n${indent}</template>`
      })
      .join('')
  }
  const markupOf = (content: ExampleSlotContent, indent: string): string => {
    if ('text' in content) return `\n${indent}${content.text}`
    const events = (content.listeners ?? [])
      .map(({ event, source }) => ` @${event}="${source}"`)
      .join('')
    const open = `${content.name}${attributesOf(content.props)}${events}`
    return content.children?.length
      ? `\n${indent}<${open}>${childrenOf(content.children, `${indent}  `)}\n${indent}</${content.name}>`
      : `\n${indent}<${open} />`
  }
  const children = childrenOf(slots.value, '    ')
  const element = children
    ? `<${name}${attributes}${listeners}>${children}\n  </${name}>`
    : `<${name}${attributes}${listeners} />`

  return `<script setup lang="ts">
import { ${imports} } from '@nono/ui'
${sources}<${'/'}script>

<template>
  ${element}
</template>`
})

const renderKey = ref(0)

function reset() {
  Object.assign(state, initialState())
  renderKey.value++
}

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

async function copyCode() {
  if (!navigator.clipboard) return

  await navigator.clipboard.writeText(code.value)
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copied.value = false), 1600)
}

onBeforeUnmount(() => clearTimeout(copyTimer))
</script>

<template>
  <article class="w-full max-w-full min-w-0 overflow-hidden rounded-xl border text-card-foreground">
    <header class="flex flex-wrap items-start justify-between gap-3 border-b p-4 sm:p-5">
      <div class="grid gap-1">
        <h3 class="font-semibold">{{ example.title }}</h3>
        <p class="text-sm text-muted-foreground">{{ example.description }}</p>
      </div>
      <button
        v-if="controls.length"
        type="button"
        class="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        @click="reset"
      >
        <DocsIcon :icon="RotateCcw" :size="14" />
        Reset
      </button>
    </header>

    <div v-if="controls.length" class="border-b bg-muted/20 px-4 py-4 sm:px-5">
      <div class="flex flex-wrap gap-4">
        <template v-for="control in visibleControls" :key="control.key">
          <ExampleSelectControl
            v-model="state[control.key]!"
            :label="control.label"
            :options="control.options ?? []"
          />
        </template>
      </div>
    </div>

    <div
      class="docs-preview relative grid min-h-36 w-full max-w-full min-w-0 place-items-center p-8 sm:min-h-44"
      :class="example.previewClass"
    >
      <ExamplePreview :key="renderKey" />
    </div>

    <div class="relative min-w-0 border-t bg-muted/40">
      <button
        type="button"
        class="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-md border bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        :aria-label="copied ? 'Code copied' : 'Copy code'"
        :title="copied ? 'Copied' : 'Copy code'"
        @click="copyCode"
      >
        <DocsIcon :icon="copied ? Check : Clipboard" />
      </button>
      <div class="w-full max-w-full min-w-0 overflow-x-auto">
        <pre
          class="m-0 w-max min-w-full p-4 pr-14 text-sm leading-6 whitespace-pre"
        ><code>{{ code }}</code></pre>
      </div>
    </div>
  </article>
</template>
