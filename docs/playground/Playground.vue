<script setup lang="ts">
import { ref } from 'vue'
import {
  Field,
  Textarea,
  fieldSizes,
  textareaSizes,
  textareaVariantNames,
  type TextareaProps,
  type TextareaSize,
  type TextareaVariant,
} from '@nono/ui'

const colors = ['primary', 'neutral', 'info', 'success', 'warning', 'error']
const submitShortcuts = ['enter', 'mod+enter'] as const

const value = ref('Design systems')
const submitted = ref('')
const variant = ref<TextareaVariant>('outline')
const color = ref('primary')
const size = ref<TextareaSize>('md')
const submitShortcut = ref<TextareaProps['submitShortcut']>()
const autoResize = ref(false)
const highlight = ref(false)
const disabled = ref(false)
const readOnly = ref(false)
const required = ref(false)

const toggles = { autoResize, highlight, disabled, readOnly, required }
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Textarea</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          variant
          <select v-model="variant" class="rounded border bg-background px-2 py-1">
            <option v-for="option in textareaVariantNames" :key="option">{{ option }}</option>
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
            <option v-for="option in textareaSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          submitShortcut
          <select v-model="submitShortcut" class="rounded border bg-background px-2 py-1">
            <option :value="undefined">none</option>
            <option v-for="option in submitShortcuts" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
        </label>
        <label v-for="(toggle, name) in toggles" :key="name" class="flex items-center gap-2">
          <input v-model="toggle.value" type="checkbox" /> {{ name }}
        </label>
      </div>
      <div class="flex flex-col items-center gap-3 rounded-lg border border-dashed p-10">
        <Textarea
          v-model="value"
          aria-label="Message"
          placeholder="Write a message"
          :variant="variant"
          :color="color"
          :size="size"
          :auto-resize="autoResize"
          :highlight="highlight"
          :disabled="disabled"
          :read-only="readOnly"
          :required="required"
          :submit-shortcut="submitShortcut"
          @submit="(text) => (submitted = text)"
        />
        <p class="text-sm text-muted-foreground">modelValue: {{ value }}</p>
        <p class="text-sm text-muted-foreground">onSubmit: {{ submitted }}</p>
      </div>
    </section>

    <section>
      <h2>variants</h2>
      <div class="grid items-start gap-x-12 gap-y-6 md:grid-cols-2">
        <section v-for="option in textareaVariantNames" :key="option">
          <h3>{{ option }}</h3>
          <Textarea :variant="option" :aria-label="option" placeholder="Write a message" />
        </section>
      </div>
    </section>

    <section>
      <h2>colors, with highlight</h2>
      <div class="grid items-start gap-x-12 gap-y-6 md:grid-cols-2">
        <section v-for="option in colors" :key="option">
          <h3>{{ option }}</h3>
          <Textarea :color="option" :aria-label="option" highlight default-value="Design systems" />
        </section>
      </div>
    </section>

    <section>
      <h2>in a Field</h2>
      <div class="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <section v-for="option in fieldSizes" :key="option">
          <h3>the field's size, {{ option }}</h3>
          <Field label="Message" description="We reply within a day." :size="option">
            <Textarea default-value="My order has not arrived." />
          </Field>
        </section>

        <section>
          <h3>its own size, sm, in an lg field</h3>
          <Field label="Message" size="lg">
            <Textarea size="sm" placeholder="Write a message" />
          </Field>
        </section>

        <section>
          <h3>invalid</h3>
          <Field label="Message" invalid :errors="[{ message: 'Write at least 20 characters.' }]">
            <Textarea default-value="Hello" />
          </Field>
        </section>

        <section>
          <h3>disabled</h3>
          <Field label="Message" disabled>
            <Textarea default-value="My order has not arrived." />
          </Field>
        </section>

        <section>
          <h3>the browser's validation, after a submit</h3>
          <form class="flex flex-col items-start gap-3" @submit.prevent>
            <Field label="Message" name="message">
              <Textarea required submit-shortcut="mod+enter" />
            </Field>
            <button class="rounded border px-3 py-1 text-sm">Send</button>
          </form>
        </section>
      </div>
    </section>
  </main>
</template>
