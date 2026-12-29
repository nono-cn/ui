<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Chip,
  chipPositions,
  chipSizes,
  Icon,
  themeColors,
  type ChipPosition,
  type ChipSize,
} from '@nono/ui'

const text = ref('3')
const color = ref('primary')
const size = ref<ChipSize>('md')
const position = ref<ChipPosition>('top-right')
const show = ref(true)
const inset = ref(false)

const toggles = { show, inset }

const box = 'size-10 border bg-muted'
const presses = ref(0)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Chip</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          text
          <input v-model="text" class="w-24 rounded border bg-background px-2 py-1" />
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
            <option v-for="option in chipSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          position
          <select v-model="position" class="rounded border bg-background px-2 py-1">
            <option v-for="option in chipPositions" :key="option">{{ option }}</option>
          </select>
        </label>
        <label v-for="(toggle, name) in toggles" :key="name" class="flex items-center gap-2">
          <input v-model="toggle.value" type="checkbox" /> {{ name }}
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Chip
          :text="text"
          :color="color"
          :size="size"
          :position="position"
          :show="show"
          :inset="inset"
        >
          <div class="size-16 border bg-muted" />
        </Chip>
      </div>
    </section>

    <section>
      <h2>colors</h2>
      <section v-for="value in [undefined, '3']" :key="String(value)">
        <h3>{{ value ? 'text' : 'dot' }}</h3>
        <div class="flex flex-wrap items-center gap-8">
          <Chip v-for="name in themeColors" :key="name" :color="name" :text="value">
            <div :class="box" />
          </Chip>
        </div>
      </section>
    </section>

    <section>
      <h2>sizes, from 3xs to 3xl</h2>
      <section v-for="value in [undefined, '3']" :key="String(value)">
        <h3>{{ value ? 'text' : 'dot' }}</h3>
        <div class="flex flex-wrap items-center gap-8">
          <Chip v-for="option in chipSizes" :key="option" :size="option" :text="value">
            <div :class="box" />
          </Chip>
        </div>
      </section>
    </section>

    <section>
      <h2>positions</h2>
      <section>
        <h3>over the corner, a long text grows away from the content</h3>
        <div class="flex flex-wrap items-center gap-16 px-6">
          <Chip v-for="option in chipPositions" :key="option" :position="option" text="99+">
            <div :class="box" />
          </Chip>
        </div>
      </section>
      <section>
        <h3>inset, a long text grows over the content</h3>
        <div class="flex flex-wrap items-center gap-16 px-6">
          <Chip v-for="option in chipPositions" :key="option" :position="option" text="99+" inset>
            <div :class="box" />
          </Chip>
        </div>
      </section>
    </section>

    <section>
      <h2>in a container that stretches its items, it stays on the corner</h2>
      <div class="flex h-24 w-48 rounded-lg border border-dashed p-3">
        <Chip position="bottom-right"><div :class="box" /></Chip>
      </div>
    </section>

    <section>
      <h2>slots</h2>
      <div class="flex flex-wrap items-center gap-10">
        <Chip text="3" color="error"><Button label="Messages" variant="outline" /></Chip>
        <Chip color="success" size="3xl">
          <div :class="box" />
          <template #indicator><Icon name="check" size="xs" /></template>
        </Chip>
        <span class="flex items-center gap-8 text-sm">
          without content <Chip /> <Chip text="3" />
        </span>
      </div>
    </section>

    <section>
      <h2>pressing the indicator presses what is under it</h2>
      <div>
        <Chip :text="presses" inset color="error">
          <Button label="Press the number" size="xl" variant="outline" @click="presses++" />
        </Chip>
      </div>
    </section>
  </main>
</template>
