<script setup lang="ts">
import { ref } from 'vue'
import {
  Badge,
  Field,
  Icon,
  Input,
  inputSizes,
  inputVariantNames,
  themeColors,
  type InputSize,
  type InputVariant,
} from '@nono/ui'

const text = ref('Design systems')
const variant = ref<InputVariant>('outline')
const color = ref('primary')
const size = ref<InputSize>('md')
const icon = ref(true)
const trailingIcon = ref(false)
const clearable = ref(true)
const highlight = ref(false)
const disabled = ref(false)
const readOnly = ref(false)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Input</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>
          variant
          <select v-model="variant">
            <option v-for="name in inputVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          color
          <select v-model="color">
            <option v-for="name in themeColors" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          size
          <select v-model="size">
            <option v-for="name in inputSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label><input v-model="icon" type="checkbox" /> icon</label>
        <label><input v-model="trailingIcon" type="checkbox" /> trailingIcon</label>
        <label><input v-model="clearable" type="checkbox" /> clearable</label>
        <label><input v-model="highlight" type="checkbox" /> highlight</label>
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="readOnly" type="checkbox" /> readOnly</label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <div class="w-80">
          <Input
            v-model="text"
            aria-label="Topic"
            placeholder="Write a topic"
            :variant="variant"
            :color="color"
            :size="size"
            :icon="icon ? 'search' : undefined"
            :trailing-icon="trailingIcon ? 'chevronDown' : undefined"
            :clearable="clearable"
            :highlight="highlight"
            :disabled="disabled"
            :read-only="readOnly"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>variant</h2>
      <div class="grid grid-cols-4 items-end gap-6">
        <section v-for="name in inputVariantNames" :key="name">
          <h3>{{ name }}</h3>
          <Input :aria-label="name" placeholder="Placeholder" :variant="name" />
        </section>
      </div>
    </section>

    <section>
      <h2>color: with highlight, and on keyboard focus</h2>
      <div class="grid grid-cols-3 gap-6">
        <Input
          v-for="name in themeColors"
          :key="name"
          :aria-label="name"
          :default-value="name"
          :color="name"
          highlight
        />
      </div>
    </section>

    <section>
      <h2>size: its text, its icons and its clear button</h2>
      <div v-for="name in inputSizes" :key="name" class="grid grid-cols-2 items-center gap-6">
        <Input
          :aria-label="`Size ${name}, clearable`"
          :default-value="`Size ${name}`"
          icon="search"
          clearable
          :size="name"
        />
        <Input
          :aria-label="`Size ${name}, with a trailing icon`"
          :default-value="`Size ${name}`"
          icon="search"
          trailing-icon="chevronDown"
          clearable
          :size="name"
        />
      </div>
    </section>

    <section>
      <h2>in its container</h2>
      <div class="grid grid-cols-2 items-start gap-6">
        <section>
          <h3>as wide as its container</h3>
          <div class="flex flex-col items-start border border-dashed p-4">
            <Input aria-label="Topic" placeholder="Write a topic" />
          </div>
        </section>
        <section>
          <h3>it shrinks, its icons do not</h3>
          <div class="flex w-28 border border-dashed p-4">
            <Input aria-label="Topic" default-value="Design systems" icon="search" clearable />
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>in a Field</h2>
      <div class="grid grid-cols-3 items-start gap-6">
        <Field label="Size lg" size="lg"><Input placeholder="Email" /></Field>
        <Field label="Size lg, its own sm" size="lg"><Input placeholder="Email" size="sm" /></Field>
        <Field label="Invalid" :errors="[{ message: 'Enter a valid email.' }]" invalid>
          <Input default-value="ada" clearable />
        </Field>
      </div>
    </section>

    <section>
      <h2>slots</h2>
      <div class="grid grid-cols-3 items-end gap-6">
        <section>
          <h3>leading</h3>
          <Input aria-label="Site" placeholder="example.com">
            <template #leading>https://</template>
          </Input>
        </section>
        <section>
          <h3>trailing</h3>
          <Input aria-label="Site" default-value="example" clearable>
            <template #trailing><Badge label=".com" size="xs" variant="soft" /></template>
          </Input>
        </section>
        <section>
          <h3>clearIcon</h3>
          <Input aria-label="Topic" default-value="Design systems" clearable>
            <template #clearIcon><Icon name="minus" /></template>
          </Input>
        </section>
      </div>
    </section>
  </main>
</template>
