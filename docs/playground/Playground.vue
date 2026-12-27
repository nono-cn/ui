<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  Alert,
  alertDefaults,
  alertVariantNames,
  Button,
  type AlertFinalFocus,
  type AlertOpenChangeDetails,
  type AlertVariant,
} from '@nono/ui'

const alert = ref<InstanceType<typeof Alert>>()

const colors = ['primary', 'neutral', 'info', 'success', 'warning', 'error']

const variant = ref<AlertVariant>(alertDefaults.variant)
const color = ref<string>(alertDefaults.color)
const icon = ref(true)
const closable = ref(true)
const iconSlot = ref(false)
const labelSlot = ref(false)
const descriptionSlot = ref(false)
const closeSlot = ref(false)
const cancel = ref(false)
const defaultOpen = ref(true)
const role = ref('alert')
const finalFocus = ref<AlertFinalFocus>('none')
const mountKey = ref(0)

const log = ref<{ id: number; text: string }[]>([])
let entries = 0

function write(text: string) {
  log.value = [{ id: ++entries, text }, ...log.value].slice(0, 12)
}

function call(method: 'open' | 'close' | 'toggle') {
  write(`${method}() returned ${alert.value?.[method]()}`)
}

function focus() {
  alert.value?.focus()
  write('focus()')
}

async function openAndFocus() {
  call('open')
  await nextTick()
  focus()
}

function openChange(open: boolean, details: AlertOpenChangeDetails) {
  if (cancel.value) details.cancel()
  const event = details.event ? `, event: ${details.event.type}` : ''
  write(`openChange(${open}, { reason: '${details.reason}'${event} })`)
}

const stage = ref<HTMLElement>()
const html = ref('')
const focused = ref('')
let observer: MutationObserver | undefined

function describeElement(element: Element | null) {
  if (!element || element === document.body) return 'the page (body)'
  const name = element.getAttribute('aria-label') ?? element.textContent?.trim()
  return `<${element.localName}> ${name}`
}

function inspect() {
  const root = stage.value?.querySelector('[data-ui="alert-root"]')
  html.value = root
    ? [...root.attributes]
        .filter(({ name }) => name !== 'class')
        .map(({ name, value }) => (value ? `${name}="${value}"` : name))
        .join('\n')
    : 'not in the page'
  focused.value = describeElement(document.activeElement)
}

const inspectLater = () => setTimeout(inspect)

onMounted(() => {
  observer = new MutationObserver(inspect)
  observer.observe(stage.value!, { attributes: true, childList: true, subtree: true })
  document.addEventListener('focusin', inspectLater)
  document.addEventListener('focusout', inspectLater)
  inspect()
})

onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('focusin', inspectLater)
  document.removeEventListener('focusout', inspectLater)
})
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Alert</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          variant
          <select v-model="variant" class="rounded border bg-background px-2 py-1">
            <option v-for="name in alertVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          color
          <select v-model="color" class="rounded border bg-background px-2 py-1">
            <option v-for="name in colors" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          <input v-model="icon" type="checkbox" /> icon
        </label>
        <label class="flex items-center gap-2">
          <input v-model="closable" type="checkbox" /> closable
        </label>
        <label class="flex items-center gap-2">
          <input v-model="iconSlot" type="checkbox" /> icon slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="labelSlot" type="checkbox" /> label slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="descriptionSlot" type="checkbox" /> description slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="closeSlot" type="checkbox" /> close slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="defaultOpen" type="checkbox" /> defaultOpen
        </label>
        <label class="flex items-center gap-2">
          <input v-model="cancel" type="checkbox" /> cancel openChange
        </label>
        <label class="flex items-center gap-2">
          role
          <select v-model="role" class="rounded border bg-background px-2 py-1">
            <option>alert</option>
            <option>status</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          finalFocus
          <select v-model="finalFocus" class="rounded border bg-background px-2 py-1">
            <option>none</option>
            <option>#final-focus</option>
          </select>
        </label>
        <Button size="sm" variant="outline" label="Mount again" @click="mountKey++" />
      </div>
      <p class="text-xs text-muted-foreground">
        defaultOpen is only read when the alert mounts: change it, then press Mount again.
      </p>
    </section>

    <section>
      <h2>expose</h2>
      <div class="flex flex-wrap gap-2">
        <Button size="sm" label="open()" @click="call('open')" />
        <Button size="sm" label="close()" @click="call('close')" />
        <Button size="sm" label="toggle()" @click="call('toggle')" />
        <Button size="sm" label="focus()" @click="focus" />
        <Button
          size="sm"
          variant="outline"
          label="open(), nextTick, focus()"
          @click="openAndFocus"
        />
        <Button id="final-focus" size="sm" variant="outline" label="#final-focus" />
      </div>
    </section>

    <section>
      <h2>alert</h2>
      <div ref="stage" class="min-h-24 rounded-lg border border-dashed p-4">
        <Alert
          :key="mountKey"
          ref="alert"
          label="Changes saved"
          description="Your report is up to date."
          :icon="icon ? 'info' : undefined"
          :variant="variant"
          :color="color"
          :closable="closable"
          :default-open="defaultOpen"
          :final-focus="finalFocus"
          :role="role"
          @open-change="openChange"
        >
          <template v-if="iconSlot" #icon><span>🚀</span></template>
          <template v-if="labelSlot" #label>Changes <strong>saved</strong></template>
          <template v-if="descriptionSlot" #description>
            Your report is <strong>up to date</strong>.
          </template>
          <template v-if="closeSlot" #close>
            <Button label="Dismiss" size="xs" variant="outline" :color="color" />
          </template>
        </Alert>
      </div>
    </section>

    <div class="grid gap-8 md:grid-cols-2">
      <section>
        <h2>what happens</h2>
        <ol data-testid="log" class="flex flex-col gap-1 font-mono text-xs">
          <li v-for="entry in log" :key="entry.id">{{ entry.text }}</li>
        </ol>
      </section>
      <section>
        <h2>root attributes</h2>
        <pre data-testid="attributes" class="text-xs">{{ html }}</pre>
        <h3>focus is on</h3>
        <pre data-testid="focused" class="text-xs">{{ focused }}</pre>
      </section>
    </div>

    <section>
      <h2>examples</h2>

      <h3>variants</h3>
      <Alert
        v-for="name in alertVariantNames"
        :key="name"
        :label="name"
        description="Your report is up to date."
        icon="info"
        closable
        :variant="name"
      />

      <h3>colors</h3>
      <Alert
        v-for="name in colors"
        :key="name"
        :label="name"
        description="Your report is up to date."
        icon="info"
        :color="name"
      />
      <Alert
        label="custom"
        description="A token of your own theme."
        icon="info"
        color="custom"
        style="--custom: oklch(0.564 0.235 350)"
      />

      <h3>content</h3>
      <Alert label="Only a label" />
      <Alert description="Only a description" />
      <Alert
        label="A label too long for its line is cut, however much there is left to say about what happened to the report"
        description="A long description wraps instead. We could not reach the server, so your last changes are only on this device. Check your connection, and save the report again before you close this page."
        icon="info"
        closable
      />

      <h3>closeButton</h3>
      <Alert
        label="With a text button"
        icon="info"
        closable
        :close-button="{
          label: 'Dismiss',
          icon: undefined,
          variant: 'outline',
          ui: { root: () => ({ 'aria-label': 'Dismiss' }) },
        }"
      />
      <Alert
        label="With its own look"
        icon="info"
        closable
        :close-button="{ icon: 'check', variant: 'solid', color: 'neutral' }"
      />

      <h3>slots</h3>
      <Alert closable variant="outline">
        <template #icon><span>🚀</span></template>
        <template #label>Version <strong>2.0</strong> is out</template>
        <template #description>
          <p>It brings a new editor.</p>
          <p>Read <a href="#changes" class="underline">what changed</a>.</p>
        </template>
        <template #close>
          <Button label="Got it" size="xs" />
        </template>
      </Alert>

      <h3>ui</h3>
      <Alert
        label="With its own classes"
        description="Each node takes HTML attributes."
        icon="info"
        closable
        :ui="{
          root: () => ({ class: 'rounded-none border-s-4 border-s-(--alert-color)' }),
          label: () => ({ class: 'uppercase' }),
          close: () => ({ class: 'rounded-full border border-dashed border-current p-0.5' }),
        }"
      />
    </section>
  </main>
</template>
