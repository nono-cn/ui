<script setup lang="ts">
import { ref } from 'vue'
import {
  Kbd,
  kbdSizes,
  kbdVariantNames,
  themeColors,
  type KbdSize,
  type KbdVariant,
} from '@nono/ui'

const shortcut = ref('mod+k')
const variant = ref<KbdVariant>('subtle')
const color = ref('neutral')
const size = ref<KbdSize>('md')

const shortcuts = ['k', 'mod+k', 'mod+shift+k', 'escape', 'enter', 'arrowup']
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Kbd</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          shortcut
          <input v-model="shortcut" class="rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          variant
          <select v-model="variant" class="rounded border bg-background px-2 py-1">
            <option v-for="option in kbdVariantNames" :key="option">{{ option }}</option>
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
            <option v-for="option in kbdSizes" :key="option">{{ option }}</option>
          </select>
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Kbd :shortcut="shortcut" :variant="variant" :color="color" :size="size" />
      </div>
    </section>

    <section>
      <h2>variants and colors</h2>
      <section v-for="option in kbdVariantNames" :key="option">
        <h3>{{ option }}</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Kbd v-for="name in themeColors" :key="name" :variant="option" :color="name">
            {{ name }}
          </Kbd>
        </div>
      </section>
    </section>

    <section>
      <h2>sizes</h2>
      <section v-for="option in kbdSizes" :key="option">
        <h3>{{ option }}</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Kbd v-for="keys in shortcuts" :key="keys" :shortcut="keys" :size="option" />
        </div>
      </section>
    </section>

    <section>
      <h2>in a line of text</h2>
      <p class="text-sm">Press <Kbd shortcut="mod+k" /> to search</p>
    </section>

    <section>
      <h2>in a narrow row, it does not shrink</h2>
      <div class="flex w-56 items-center gap-2 rounded-lg border border-dashed p-2 text-sm">
        <span>Search in every project of the team</span>
        <Kbd shortcut="mod+shift+k" />
      </div>
    </section>

    <section>
      <h2>slot</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Kbd>Space</Kbd>
        <Kbd><span>Ctrl</span><span>K</span></Kbd>
        <Kbd v-slot="{ text }" shortcut="mod+k">Press {{ text }}</Kbd>
      </div>
    </section>
  </main>
</template>
