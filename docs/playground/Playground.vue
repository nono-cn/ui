<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  ButtonGroup,
  buttonGroupOrientations,
  buttonGroupSizes,
  buttonVariantNames,
  type ButtonGroupOrientation,
  type ButtonGroupSize,
  type ButtonVariant,
} from '@nono/ui'

const size = ref<ButtonGroupSize>('md')
const orientation = ref<ButtonGroupOrientation>('horizontal')
const variant = ref<ButtonVariant>('outline')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">ButtonGroup</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>
          size
          <select v-model="size">
            <option v-for="name in buttonGroupSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          orientation
          <select v-model="orientation">
            <option v-for="name in buttonGroupOrientations" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          variant of its buttons
          <select v-model="variant">
            <option v-for="name in buttonVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
      </div>
      <div class="flex h-56 items-center justify-center rounded-lg border border-dashed p-6">
        <ButtonGroup :size="size" :orientation="orientation">
          <Button label="Copy" :variant="variant" />
          <Button label="Paste as text" :variant="variant" />
          <Button icon="trash2" aria-label="Delete" :variant="variant" />
        </ButtonGroup>
      </div>
    </section>

    <section>
      <h2>every button takes the size of the group</h2>
      <div class="flex flex-wrap items-end gap-6">
        <section v-for="name in buttonGroupSizes" :key="name">
          <h3>{{ name }}</h3>
          <ButtonGroup :size="name">
            <Button label="Copy" variant="outline" size="xl" />
            <Button label="Paste" variant="outline" size="xs" />
          </ButtonGroup>
        </section>
      </div>
    </section>

    <section style="--radius: 0.75rem">
      <h2>only the outer corners are rounded (here with a --radius of 0.75rem)</h2>
      <div class="grid grid-cols-4 items-start gap-6">
        <section class="items-start">
          <h3>horizontal</h3>
          <ButtonGroup>
            <Button label="One" variant="outline" />
            <Button label="Two" variant="outline" />
            <Button label="Three" variant="outline" />
          </ButtonGroup>
        </section>
        <section class="items-start">
          <h3>from right to left</h3>
          <ButtonGroup dir="rtl">
            <Button label="One" variant="outline" />
            <Button label="Two" variant="outline" />
            <Button label="Three" variant="outline" />
          </ButtonGroup>
        </section>
        <section class="items-start">
          <h3>vertical</h3>
          <ButtonGroup orientation="vertical">
            <Button label="One" variant="outline" />
            <Button label="Two" variant="outline" />
            <Button label="Three" variant="outline" />
          </ButtonGroup>
        </section>
        <section class="items-start">
          <h3>a single button, all of them</h3>
          <ButtonGroup>
            <Button label="Alone" variant="outline" />
          </ButtonGroup>
        </section>
      </div>
    </section>

    <section>
      <h2>vertical: every button as wide as the widest, also one with only an icon</h2>
      <div>
        <ButtonGroup orientation="vertical">
          <Button label="Copy" variant="outline" />
          <Button label="Paste without its format" variant="outline" />
          <Button icon="trash2" aria-label="Delete" variant="outline" />
        </ButtonGroup>
      </div>
    </section>

    <section>
      <h2>focus: go through them with Tab, the ring is not covered by the next button</h2>
      <div class="flex items-start gap-10">
        <ButtonGroup>
          <Button label="Copy" />
          <Button label="Cut" />
          <Button label="Paste" />
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button label="Copy" />
          <Button label="Cut" />
          <Button label="Paste" />
        </ButtonGroup>
      </div>
    </section>

    <section>
      <h2>in a line of text, as wide as its buttons</h2>
      <p>
        Pick
        <ButtonGroup size="xs">
          <Button label="Yes" variant="outline" />
          <Button label="No" variant="outline" />
        </ButtonGroup>
        to go on
      </p>
    </section>
  </main>
</template>
