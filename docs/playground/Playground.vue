<script setup lang="ts">
import { ref } from 'vue'
import { Button, Checkbox, checkboxSizes, Field, themeColors, type CheckedState } from '@nono/ui'

const checked = ref<CheckedState>(true)
const lastChange = ref('none')
const submitted = ref('nothing')

function submit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = [...data].map(([name, value]) => `${name}=${value}`).join(', ') || 'nothing'
}
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Checkbox</h1>

    <section>
      <h2>Base</h2>
      <p class="text-sm">In a line of text <Checkbox aria-label="Alone" /></p>
    </section>

    <section>
      <h2>modelValue and checkedChange</h2>
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <Checkbox
          v-model="checked"
          aria-label="With v-model"
          @checked-change="(value, { reason }) => (lastChange = `${value}, ${reason}`)"
        />
        <Button
          label="indeterminate"
          size="sm"
          variant="outline"
          @click="checked = 'indeterminate'"
        />
        <span>modelValue: {{ checked }}</span>
        <span>checkedChange: {{ lastChange }}</span>
      </div>
    </section>

    <section>
      <h2>defaultValue</h2>
      <div class="flex gap-3">
        <Checkbox aria-label="Checked" :default-value="true" />
        <Checkbox aria-label="Indeterminate" default-value="indeterminate" />
      </div>
    </section>

    <section>
      <h2>In a Field</h2>
      <Field
        label="Field label, no checkbox label"
        description="The description of the field"
        class="max-w-sm md:grid-cols-[auto_1fr] md:items-center md:gap-x-2"
        :ui="{
          container: () => ({ class: 'md:col-start-1 md:row-start-1' }),
          header: () => ({ class: 'md:col-start-2' }),
          description: () => ({ class: 'md:col-start-2' }),
        }"
      >
        <Checkbox />
      </Field>
      <div class="grid max-w-3xl gap-3 md:grid-cols-2">
        <Field
          v-for="name in themeColors"
          :key="name"
          :label="`Field as a card, ${name}`"
          description="Pressing anywhere on it checks the box"
          class="relative grid-cols-[auto_1fr] items-center gap-x-2 rounded-lg border border-border p-3.5 transition-[background-color,border-color] hover:bg-muted/50 has-data-checked:border-(--card-color-text) has-data-checked:bg-(--card-color)/10"
          :style="{ '--card-color': `var(--${name})`, '--card-color-text': `var(--${name}-text)` }"
          :ui="{
            container: () => ({ class: 'col-start-1 row-start-1' }),
            header: () => ({ class: 'col-start-2' }),
            label: () => ({ class: 'cursor-pointer before:absolute before:-inset-px' }),
            description: () => ({ class: 'col-start-2' }),
          }"
        >
          <Checkbox :color="name" :default-value="true" />
        </Field>
      </div>
      <div class="grid max-w-3xl gap-3 md:grid-cols-2">
        <Field
          label="Box at the end, in the line of the label"
          description="Pressing anywhere on it checks the box"
          class="relative grid-cols-[1fr_auto] items-center gap-x-2 rounded-lg border border-border p-3.5 transition-[background-color,border-color] hover:bg-muted/50 has-data-checked:border-(--card-color-text) has-data-checked:bg-(--card-color)/10"
          :style="{ '--card-color': 'var(--success)', '--card-color-text': 'var(--success-text)' }"
          :ui="{
            container: () => ({ class: 'col-start-2 row-start-1' }),
            header: () => ({ class: 'col-start-1' }),
            label: () => ({ class: 'cursor-pointer before:absolute before:-inset-px' }),
            description: () => ({ class: 'col-start-1' }),
          }"
        >
          <Checkbox color="success" :default-value="true" />
        </Field>
        <Field
          label="Box at the end, centered"
          description="Pressing anywhere on it checks the box"
          class="relative grid-cols-[1fr_auto] items-center gap-x-2 rounded-lg border border-border p-3.5 transition-[background-color,border-color] hover:bg-muted/50 has-data-checked:border-(--card-color-text) has-data-checked:bg-(--card-color)/10"
          :style="{ '--card-color': 'var(--success)', '--card-color-text': 'var(--success-text)' }"
          :ui="{
            container: () => ({ class: 'col-start-2 row-span-2 row-start-1' }),
            header: () => ({ class: 'col-start-1' }),
            label: () => ({ class: 'cursor-pointer before:absolute before:-inset-px' }),
            description: () => ({ class: 'col-start-1' }),
          }"
        >
          <Checkbox color="success" :default-value="true" />
        </Field>
      </div>
      <div class="grid max-w-3xl gap-8 md:grid-cols-2">
        <Field label="Field label, no checkbox label" description="The description of the field">
          <Checkbox />
        </Field>
        <Field label="Disabled field, no checkbox label" disabled>
          <Checkbox :default-value="true" />
        </Field>
        <Field
          label="Invalid field, no checkbox label"
          invalid
          :errors="[{ message: 'Accept them.' }]"
        >
          <Checkbox />
        </Field>
      </div>
    </section>

    <section>
      <h2>color</h2>
      <div class="flex gap-3">
        <Checkbox
          v-for="name in themeColors"
          :key="name"
          :aria-label="name"
          :color="name"
          :default-value="true"
        />
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="flex flex-col gap-3">
        <Checkbox
          v-for="name in checkboxSizes"
          :key="name"
          :aria-label="name"
          :size="name"
          :default-value="true"
        />
      </div>
    </section>

    <section>
      <h2>icon and indeterminateIcon</h2>
      <div class="flex gap-3">
        <Checkbox aria-label="icon star" icon="star" :default-value="true" />
        <Checkbox
          aria-label="indeterminateIcon x"
          indeterminate-icon="x"
          default-value="indeterminate"
        />
      </div>
    </section>

    <section>
      <h2>disabled, readOnly and required</h2>
      <div class="flex gap-3">
        <Checkbox aria-label="disabled" disabled />
        <Checkbox aria-label="disabled, checked" disabled :default-value="true" />
        <Checkbox aria-label="readOnly" read-only :default-value="true" />
        <Checkbox aria-label="readOnly and disabled" read-only disabled :default-value="true" />
        <Checkbox aria-label="required" required />
      </div>
    </section>

    <section>
      <h2>name, value and form</h2>
      <div class="flex items-center gap-3 text-sm">
        <form id="signup" class="flex items-center gap-3" @submit.prevent="submit">
          <Checkbox aria-label="name" name="terms" />
          <Checkbox aria-label="name and value" name="plan" value="pro" :default-value="true" />
          <Button label="submit" type="submit" size="sm" variant="outline" />
        </form>
        <Checkbox aria-label="outside, with form" name="news" value="yes" form="signup" />
        <span>submitted: {{ submitted }}</span>
      </div>
    </section>

    <section>
      <h2>indicator slot</h2>
      <div class="flex items-center gap-3">
        <Checkbox
          v-for="value in [true, 'indeterminate', false] as const"
          :key="String(value)"
          :aria-label="`indicator slot, ${value}`"
          size="xl"
          :default-value="value"
        >
          <template #indicator="{ indeterminate }">
            <span class="text-xs">{{ indeterminate ? '?' : '!' }}</span>
          </template>
        </Checkbox>
      </div>
    </section>

    <section>
      <h2>ui</h2>
      <div class="flex">
        <Checkbox
          aria-label="Styled"
          :default-value="true"
          :ui="{ root: () => ({ class: 'rounded-full' }) }"
        />
      </div>
    </section>
  </main>
</template>
