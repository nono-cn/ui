<script setup lang="ts">
import { ref } from 'vue'
import {
  Field,
  Input,
  Password,
  RadioGroup,
  Slider,
  Textarea,
  fieldSizes,
  type FieldSize,
} from '@nono/ui'

const label = ref('Email')
const hint = ref('Optional')
const description = ref('We only use it to send receipts.')
const error = ref('')
const size = ref<FieldSize>('md')
const disabled = ref(false)
const invalid = ref(false)
const labelSlot = ref(false)
const hintSlot = ref(false)
const descriptionSlot = ref(false)
const errorSlot = ref(false)

const texts = { label, hint, description, error }

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
]
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Field</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label v-for="(text, name) in texts" :key="name" class="flex items-center gap-2">
          {{ name }}
          <input v-model="text.value" class="rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="option in fieldSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          <input v-model="disabled" type="checkbox" /> disabled
        </label>
        <label class="flex items-center gap-2">
          <input v-model="invalid" type="checkbox" /> invalid
        </label>
        <label class="flex items-center gap-2">
          <input v-model="labelSlot" type="checkbox" /> label slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="hintSlot" type="checkbox" /> hint slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="descriptionSlot" type="checkbox" /> description slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="errorSlot" type="checkbox" /> error slot
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Field
          class="max-w-sm"
          name="email"
          :label="label"
          :hint="hint"
          :description="description"
          :invalid="invalid || undefined"
          :errors="[{ message: error }]"
          :size="size"
          :disabled="disabled"
        >
          <Input placeholder="ada@example.com" />
          <template v-if="labelSlot" #label>Label slot</template>
          <template v-if="hintSlot" #hint>Hint slot</template>
          <template v-if="descriptionSlot" #description>Description slot</template>
          <template v-if="errorSlot" #error="{ message }">Error slot: {{ message }}</template>
        </Field>
      </div>
    </section>

    <section>
      <h2>examples</h2>
      <div class="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <section v-for="option in fieldSizes" :key="option">
          <h3>size {{ option }}</h3>
          <Field
            label="Password"
            hint="Required"
            description="At least 12 characters."
            invalid
            :errors="[{ message: 'Too short.' }]"
            :size="option"
          >
            <Password />
          </Field>
        </section>

        <section>
          <h3>several errors</h3>
          <Field
            label="Username"
            invalid
            :errors="[{ message: 'Too short.' }, { message: 'Use only letters.' }]"
          >
            <Input />
          </Field>
        </section>

        <section>
          <h3>the browser's validation, after a submit</h3>
          <form class="flex flex-col items-start gap-3" @submit.prevent>
            <Field label="Work email" name="work-email">
              <input type="email" required />
            </Field>
            <button class="rounded border px-3 py-1 text-sm">Send</button>
          </form>
        </section>

        <section>
          <h3>own messages for the browser's validation, after a submit</h3>
          <form class="flex flex-col items-start gap-3" @submit.prevent>
            <Field
              label="Billing email"
              name="billing-email"
              :errors="[
                { match: 'valueMissing', message: 'Enter your email.' },
                { match: 'typeMismatch', message: 'Enter an email like ada@example.com.' },
              ]"
            >
              <Input type="email" required />
            </Field>
            <button class="rounded border px-3 py-1 text-sm">Send</button>
          </form>
        </section>

        <section>
          <h3>a native control</h3>
          <Field label="Country" name="country" description="Where you pay taxes.">
            <select class="w-full rounded border bg-background px-2 py-1">
              <option>Spain</option>
              <option>Portugal</option>
            </select>
          </Field>
        </section>

        <section>
          <h3>a textarea</h3>
          <Field label="Bio" hint="Optional">
            <Textarea />
          </Field>
        </section>

        <section>
          <h3>a radio group</h3>
          <Field label="Plan" description="You can change it later.">
            <RadioGroup :items="plans" default-value="pro" />
          </Field>
        </section>

        <section>
          <h3>a slider</h3>
          <Field label="Volume" hint="75%">
            <Slider :default-value="75" />
          </Field>
        </section>
      </div>
    </section>
  </main>
</template>
