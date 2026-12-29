<script setup lang="ts">
import { ref } from 'vue'
import {
  Field,
  Textarea,
  textareaSizes,
  textareaVariantNames,
  themeColors,
  type TextareaSize,
  type TextareaVariant,
} from '@nono/ui'

const text = ref('Design systems')
const variant = ref<TextareaVariant>('outline')
const color = ref('primary')
const size = ref<TextareaSize>('md')
const autoResize = ref(false)
const highlight = ref(false)
const disabled = ref(false)
const readOnly = ref(false)
const invalid = ref(false)

const toggles = { autoResize, highlight, disabled, readOnly, invalid }

const message = ref('')
const sent = ref<string[]>([])

const send = (value: string) => {
  sent.value.push(value)
  message.value = ''
}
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
            <option v-for="option in themeColors" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="option in textareaSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label v-for="(toggle, name) in toggles" :key="name" class="flex items-center gap-2">
          <input v-model="toggle.value" type="checkbox" /> {{ name }}
        </label>
      </div>
      <div class="rounded-lg border border-dashed p-10">
        <Textarea
          v-model="text"
          aria-label="Example"
          placeholder="Write a message"
          :variant="variant"
          :color="color"
          :size="size"
          :auto-resize="autoResize"
          :highlight="highlight"
          :disabled="disabled"
          :read-only="readOnly"
          :aria-invalid="invalid ? 'true' : undefined"
        />
      </div>
      <p class="text-sm text-muted-foreground">modelValue: {{ JSON.stringify(text) }}</p>
    </section>

    <section>
      <h2>variants</h2>
      <div class="grid grid-cols-2 gap-4">
        <Textarea
          v-for="option in textareaVariantNames"
          :key="option"
          :variant="option"
          :placeholder="option"
          :aria-label="option"
        />
      </div>
    </section>

    <section>
      <h2>colors, with highlight</h2>
      <div class="grid grid-cols-3 gap-4">
        <Textarea
          v-for="name in themeColors"
          :key="name"
          :color="name"
          :default-value="name"
          :aria-label="name"
          highlight
        />
      </div>
    </section>

    <section>
      <h2>sizes</h2>
      <Textarea
        v-for="option in textareaSizes"
        :key="option"
        :size="option"
        :default-value="option"
        :aria-label="option"
      />
    </section>

    <section>
      <h2>in a row, it shrinks</h2>
      <div class="flex w-64 items-center gap-3 rounded-lg border border-dashed p-2 text-sm">
        <Textarea default-value="Ada Lovelace, team lead" aria-label="In a row" />
        <span class="shrink-0">Ada Lovelace</span>
      </div>
    </section>

    <section>
      <h2>in a Field</h2>
      <div class="grid grid-cols-3 gap-4">
        <Field size="xl"><Textarea default-value="size xl" aria-label="size xl" /></Field>
        <Field disabled><Textarea default-value="disabled" aria-label="disabled" /></Field>
        <Field invalid><Textarea default-value="invalid" aria-label="invalid" /></Field>
      </div>
    </section>

    <section>
      <h2>onSubmit, with Enter</h2>
      <Textarea
        v-model="message"
        auto-resize
        submit-shortcut="enter"
        placeholder="Press Enter to send, Shift+Enter for a new line"
        aria-label="Message"
        :on-submit="send"
      />
      <p class="text-sm text-muted-foreground">sent: {{ JSON.stringify(sent) }}</p>
    </section>
  </main>
</template>
