<script setup lang="ts">
import {
  Checkbox,
  Field,
  fieldIndicators,
  fieldOrientations,
  fieldSizes,
  Input,
  Link,
  Textarea,
  themeColors,
} from '@nono/ui'

const description = 'The description of the field'
const errors = [{ message: 'The error of the field' }]
const longLabel =
  'A label as long as this one wraps into several lines when there is no room for it, and the control stays next to the first one'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Field</h1>

    <section>
      <h2>orientation</h2>
      <div class="grid max-w-3xl items-start gap-8 md:grid-cols-2">
        <Field
          v-for="orientation in fieldOrientations"
          :key="orientation"
          :label="orientation"
          :description="description"
          :orientation="orientation"
        >
          <Checkbox />
        </Field>
      </div>
    </section>

    <section v-for="indicator in fieldIndicators" :key="indicator">
      <h2>horizontal, indicator {{ indicator }}</h2>
      <div class="grid max-w-3xl items-start gap-8 md:grid-cols-2">
        <Field label="Only a label" orientation="horizontal" :indicator="indicator">
          <Checkbox />
        </Field>
        <Field
          label="With a description"
          :description="description"
          orientation="horizontal"
          :indicator="indicator"
        >
          <Checkbox />
        </Field>
        <Field
          label="With a hint and an error"
          hint="Optional"
          :description="description"
          orientation="horizontal"
          :indicator="indicator"
          invalid
          :errors="errors"
        >
          <Checkbox />
        </Field>
        <Field
          :label="longLabel"
          :description="description"
          orientation="horizontal"
          :indicator="indicator"
        >
          <Checkbox />
        </Field>
      </div>
    </section>

    <section>
      <h2>card</h2>
      <div class="grid max-w-3xl items-start gap-4 md:grid-cols-2">
        <Field
          v-for="indicator in fieldIndicators"
          :key="indicator"
          variant="card"
          :label="`horizontal, ${indicator}`"
          :description="description"
          orientation="horizontal"
          :indicator="indicator"
        >
          <Checkbox />
        </Field>
        <Field variant="card" label="vertical" :description="description">
          <Checkbox />
        </Field>
        <Field variant="card" label="With an input" hint="Optional" :description="description">
          <Input placeholder="hollis@example.com" />
        </Field>
        <Field variant="card" label="With a textarea" hint="Optional" :description="description">
          <Textarea />
        </Field>
        <Field
          variant="card"
          label="With an error"
          :description="description"
          orientation="horizontal"
          invalid
          :errors="errors"
        >
          <Checkbox />
        </Field>
        <Field variant="card" label="With a link" orientation="horizontal">
          <Checkbox />
          <template #description>It opens <Link href="#terms" label="the terms" /></template>
        </Field>
        <Field
          variant="card"
          label="Disabled"
          :description="description"
          orientation="horizontal"
          disabled
        >
          <Checkbox :default-value="true" />
        </Field>
        <Field variant="card" label="Read-only" :description="description" orientation="horizontal">
          <Checkbox read-only :default-value="true" />
        </Field>
      </div>
    </section>

    <section>
      <h2>card, color</h2>
      <div class="grid max-w-3xl items-start gap-4 md:grid-cols-2">
        <template v-for="color in themeColors" :key="color">
          <Field
            variant="card"
            :color="color"
            :label="color"
            :description="description"
            orientation="horizontal"
          >
            <Checkbox :default-value="true" />
          </Field>
          <Field
            variant="card"
            :color="color"
            :label="color"
            :description="description"
            orientation="horizontal"
            indicator="end"
          >
            <Checkbox :default-value="true" />
          </Field>
        </template>
      </div>
    </section>

    <section>
      <h2>card, size</h2>
      <div class="flex max-w-sm flex-col gap-4">
        <Field
          v-for="size in fieldSizes"
          :key="size"
          variant="card"
          :label="size"
          :description="description"
          orientation="horizontal"
          :size="size"
        >
          <Checkbox />
        </Field>
      </div>
    </section>

    <section>
      <h2>horizontal, size</h2>
      <div class="flex max-w-sm flex-col gap-4">
        <Field
          v-for="size in fieldSizes"
          :key="size"
          :label="size"
          :description="description"
          orientation="horizontal"
          :size="size"
        >
          <Checkbox />
        </Field>
      </div>
    </section>
  </main>
</template>
