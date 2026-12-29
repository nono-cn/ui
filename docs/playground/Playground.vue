<script setup lang="ts">
import { computed, ref } from 'vue'
import { Badge, Field, fieldSizes, Icon, Input, Switch, Textarea, type FieldSize } from '@nono/ui'

const label = ref('Email')
const hint = ref('Optional')
const description = ref('We only use it to send receipts.')
const error = ref('Enter a valid email.')
const size = ref<FieldSize>('md')
const invalid = ref(false)
const disabled = ref(false)

const errors = computed(() => [{ message: error.value }])
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Field</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_input:not([type])]:rounded [&_input:not([type])]:border [&_input:not([type])]:bg-background [&_input:not([type])]:px-2 [&_input:not([type])]:py-1 [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>label <input v-model="label" class="w-28" /></label>
        <label>hint <input v-model="hint" class="w-28" /></label>
        <label>description <input v-model="description" class="w-60" /></label>
        <label>error <input v-model="error" class="w-44" /></label>
        <label>
          size
          <select v-model="size">
            <option v-for="name in fieldSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label><input v-model="invalid" type="checkbox" /> invalid</label>
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <div class="w-80">
          <Field
            :label="label"
            :hint="hint"
            :description="description"
            :errors="errors"
            :size="size"
            :invalid="invalid"
            :disabled="disabled"
          >
            <Input placeholder="ada@example.com" />
          </Field>
        </div>
      </div>
    </section>

    <section>
      <h2>size: its texts and its control</h2>
      <div class="grid grid-cols-3 items-start gap-6">
        <Field
          v-for="name in fieldSizes"
          :key="name"
          :label="`Size ${name}`"
          hint="Optional"
          description="A description."
          :errors="[{ message: 'An error.' }]"
          invalid
          :size="name"
        >
          <Input placeholder="ada@example.com" />
        </Field>
      </div>
    </section>

    <section>
      <h2>label and hint</h2>
      <div class="grid grid-cols-3 items-start gap-6">
        <section>
          <h3>only a label</h3>
          <Field label="Email"><Input /></Field>
        </section>
        <section>
          <h3>only a hint, still at the end</h3>
          <Field hint="Optional"><Input aria-label="Email" /></Field>
        </section>
        <section>
          <h3>neither, with no header</h3>
          <Field description="A description."><Input aria-label="Email" /></Field>
        </section>
      </div>
    </section>

    <section>
      <h2>errors</h2>
      <div class="grid grid-cols-3 items-start gap-6">
        <section>
          <h3>several, after the description</h3>
          <Field
            label="Email"
            description="We only use it to send receipts."
            :errors="[{ message: 'Enter a valid email.' }, { message: 'It is already taken.' }]"
            invalid
          >
            <Input />
          </Field>
        </section>
        <section>
          <h3>none: it shows the browser's</h3>
          <Field label="Email" invalid><Input required /></Field>
        </section>
        <section>
          <h3>none, and nothing wrong: no space</h3>
          <Field label="Email" invalid class="border border-dashed"><Input /></Field>
        </section>
      </div>
    </section>

    <section>
      <h2>other controls</h2>
      <div class="grid grid-cols-2 items-start gap-6">
        <Field label="Notes" hint="Optional"><Textarea /></Field>
        <Field label="News" description="One email a month."><Switch /></Field>
      </div>
    </section>

    <section>
      <h2>as wide as its container</h2>
      <div class="flex w-72 flex-col items-start border border-dashed p-4">
        <Field label="Email"><Input /></Field>
      </div>
    </section>

    <section>
      <h2>slots</h2>
      <div class="w-96">
        <Field :errors="[{ message: 'Enter a valid email.' }]" invalid>
          <template #label><Icon name="user" size="sm" /> Email</template>
          <template #hint
            ><Badge label="Optional" size="xs" variant="soft" color="neutral"
          /></template>
          <template #description>
            We only use it to send receipts. <a href="#" class="underline">Read more</a>
          </template>
          <template #error="{ message }"><b>Oops:</b> {{ message }}</template>
          <Input />
        </Field>
      </div>
    </section>
  </main>
</template>
