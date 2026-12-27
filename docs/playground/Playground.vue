<script setup lang="ts">
import { ref } from 'vue'
import {
  Avatar,
  Button,
  Chip,
  Icon,
  IconTile,
  chipDefaults,
  chipPositions,
  chipSizes,
  themeColors,
  type ChipPosition,
  type ChipSize,
} from '@nono/ui'

const text = ref('3')
const color = ref<string>(chipDefaults.color)
const size = ref<ChipSize>(chipDefaults.size)
const position = ref<ChipPosition>(chipDefaults.position)
const show = ref<boolean>(chipDefaults.show)
const inset = ref<boolean>(chipDefaults.inset)
const indicatorSlot = ref(false)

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
            <option v-for="name in themeColors" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="name in chipSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          position
          <select v-model="position" class="rounded border bg-background px-2 py-1">
            <option v-for="name in chipPositions" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          <input v-model="show" type="checkbox" /> show
        </label>
        <label class="flex items-center gap-2">
          <input v-model="inset" type="checkbox" /> inset
        </label>
        <label class="flex items-center gap-2">
          <input v-model="indicatorSlot" type="checkbox" /> indicator slot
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
          <Avatar text="al" size="xl" />
          <template v-if="indicatorSlot" #indicator><Icon name="check" size="xs" /></template>
        </Chip>
      </div>
    </section>

    <section>
      <h2>color</h2>
      <div class="flex flex-wrap items-center gap-6">
        <Chip v-for="name in themeColors" :key="name" :color="name" text="3"><Avatar /></Chip>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="flex flex-wrap items-center gap-6">
        <Chip v-for="name in chipSizes" :key="name" :size="name"><Avatar /></Chip>
      </div>
      <div class="flex flex-wrap items-center gap-6">
        <Chip v-for="name in chipSizes" :key="name" :size="name" text="3"><Avatar /></Chip>
      </div>
    </section>

    <section>
      <h2>position: dot, long text, inset and inset with a long text</h2>
      <div class="grid gap-8 md:grid-cols-2">
        <section v-for="name in chipPositions" :key="name">
          <h3>{{ name }}</h3>
          <div class="flex flex-wrap items-center gap-10 px-4">
            <Chip :position="name"><Avatar /></Chip>
            <Chip :position="name" text="99+"><Avatar /></Chip>
            <Chip :position="name" inset><Avatar /></Chip>
            <Chip :position="name" inset text="99+"><Avatar /></Chip>
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>examples</h2>
      <div class="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <section>
          <h3>zero counts, an empty text leaves a dot</h3>
          <div class="flex items-center gap-8">
            <Chip :text="0"><Avatar /></Chip>
            <Chip text=""><Avatar /></Chip>
          </div>
        </section>

        <section>
          <h3>a press on the indicator reaches the button: {{ presses }}</h3>
          <Chip text="99+" inset>
            <Button variant="outline" label="Messages" @click="presses++" />
          </Chip>
        </section>

        <section>
          <h3>in a column: the dot stays on the corner</h3>
          <div class="flex w-48 flex-col gap-3 border border-dashed p-3">
            <Chip color="success"><Avatar text="al" /></Chip>
            <span class="text-sm">Ada Lovelace</span>
          </div>
        </section>

        <section>
          <h3>in a taller row: the dot stays on the corner</h3>
          <div class="flex h-24 w-48 gap-3 border border-dashed p-3">
            <Chip color="success" position="bottom-right"><Avatar text="al" /></Chip>
            <span class="text-sm">Ada Lovelace</span>
          </div>
        </section>

        <section>
          {{ presses }}
          <h3>indicator slot</h3>
          <Chip color="success" size="3xl" position="bottom-right" @click="presses++">
            <IconTile icon="fileText" />
            <template #indicator><Icon name="check" size="xs" /></template>
          </Chip>
        </section>

        <section>
          <h3>without content</h3>
          <Chip text="3" />
        </section>
      </div>
    </section>
  </main>
</template>
