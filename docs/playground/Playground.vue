<script setup lang="ts">
import { ref } from 'vue'
import { Button, Checkbox, checkboxSizes, themeColors, type CheckedState } from '@nono/ui'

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
      <div class="flex items-center gap-3">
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
          :ui="{ control: () => ({ class: 'rounded-full' }) }"
        />
      </div>
    </section>
  </main>
</template>
