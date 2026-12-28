<script setup lang="ts">
import { ref } from 'vue'
import {
  Field,
  Input,
  fieldSizes,
  inputSizes,
  inputVariantNames,
  type InputSize,
  type InputVariant,
} from '@nono/ui'

const colors = ['primary', 'neutral', 'info', 'success', 'warning', 'error']

const value = ref('Design systems')
const variant = ref<InputVariant>('outline')
const color = ref('primary')
const size = ref<InputSize>('md')
const icon = ref(true)
const trailingIcon = ref(false)
const clearable = ref(true)
const highlight = ref(false)
const disabled = ref(false)
const readOnly = ref(false)
const required = ref(false)
const leadingSlot = ref(false)
const trailingSlot = ref(false)
const clearIconSlot = ref(false)

const toggles = {
  icon,
  trailingIcon,
  clearable,
  highlight,
  disabled,
  readOnly,
  required,
  'leading slot': leadingSlot,
  'trailing slot': trailingSlot,
  'clearIcon slot': clearIconSlot,
}
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Input</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          variant
          <select v-model="variant" class="rounded border bg-background px-2 py-1">
            <option v-for="option in inputVariantNames" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          color
          <select v-model="color" class="rounded border bg-background px-2 py-1">
            <option v-for="option in colors" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="option in inputSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label v-for="(toggle, name) in toggles" :key="name" class="flex items-center gap-2">
          <input v-model="toggle.value" type="checkbox" /> {{ name }}
        </label>
      </div>
      <div class="flex flex-col items-center gap-3 rounded-lg border border-dashed p-10">
        <Input
          v-model="value"
          aria-label="Search"
          placeholder="Search docs"
          :variant="variant"
          :color="color"
          :size="size"
          :icon="icon ? 'search' : undefined"
          :trailing-icon="trailingIcon ? 'chevronDown' : undefined"
          :clearable="clearable"
          :highlight="highlight"
          :disabled="disabled"
          :read-only="readOnly"
          :required="required"
        >
          <template v-if="leadingSlot" #leading>https://</template>
          <template v-if="trailingSlot" #trailing>.com</template>
          <template v-if="clearIconSlot" #clearIcon>C</template>
        </Input>
        <p class="text-sm text-muted-foreground">modelValue: {{ value }}</p>
      </div>
    </section>

    <section>
      <h2>variants</h2>
      <div class="grid items-start gap-x-12 gap-y-6 md:grid-cols-2">
        <section v-for="option in inputVariantNames" :key="option">
          <h3>{{ option }}</h3>
          <Input :variant="option" :aria-label="option" placeholder="Search docs" icon="search" />
        </section>
      </div>
    </section>

    <section>
      <h2>colors, with highlight</h2>
      <div class="grid items-start gap-x-12 gap-y-6 md:grid-cols-2">
        <section v-for="option in colors" :key="option">
          <h3>{{ option }}</h3>
          <Input :color="option" :aria-label="option" highlight default-value="Design systems" />
        </section>
      </div>
    </section>

    <section>
      <h2>in a Field</h2>
      <div class="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <section v-for="option in fieldSizes" :key="option">
          <h3>the field's size, {{ option }}</h3>
          <Field label="Email" description="We only use it to send receipts." :size="option">
            <Input icon="search" clearable default-value="ada@example.com" />
          </Field>
        </section>

        <section>
          <h3>its own size, sm, in an lg field</h3>
          <Field label="Email" size="lg">
            <Input size="sm" placeholder="ada@example.com" />
          </Field>
        </section>

        <section>
          <h3>invalid</h3>
          <Field label="Email" invalid :errors="[{ message: 'Enter a valid email.' }]">
            <Input default-value="ada@" clearable />
          </Field>
        </section>

        <section>
          <h3>disabled</h3>
          <Field label="Email" disabled>
            <Input default-value="ada@example.com" clearable />
          </Field>
        </section>

        <section>
          <h3>the browser's validation, after a submit</h3>
          <form class="flex flex-col items-start gap-3" @submit.prevent>
            <Field label="Work email" name="work-email">
              <Input type="email" required />
            </Field>
            <button class="rounded border px-3 py-1 text-sm">Send</button>
          </form>
        </section>
      </div>
    </section>
  </main>
</template>
