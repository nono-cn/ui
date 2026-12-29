<script setup lang="ts">
import { ref } from 'vue'
import {
  Badge,
  Separator,
  separatorOrientations,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  themeColors,
  type SeparatorOrientation,
  type SeparatorPosition,
  type SeparatorSize,
  type SeparatorType,
} from '@nono/ui'

const label = ref('or')
const orientation = ref<SeparatorOrientation>('horizontal')
const type = ref<SeparatorType>('solid')
const size = ref<SeparatorSize>('sm')
const position = ref<SeparatorPosition>('center')
const color = ref('')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Separator</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>
          label
          <input v-model="label" class="w-32 rounded border bg-background px-2 py-1" />
        </label>
        <label>
          orientation
          <select v-model="orientation">
            <option v-for="name in separatorOrientations" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          type
          <select v-model="type">
            <option v-for="name in separatorTypes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          size
          <select v-model="size">
            <option v-for="name in separatorSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          position
          <select v-model="position">
            <option v-for="name in separatorPositions" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          color
          <select v-model="color">
            <option value="">none</option>
            <option v-for="name in themeColors" :key="name">{{ name }}</option>
          </select>
        </label>
      </div>
      <div class="flex h-48 items-center justify-center rounded-lg border border-dashed p-6">
        <Separator
          :label="label"
          :orientation="orientation"
          :type="type"
          :size="size"
          :position="position"
          :color="color"
        />
      </div>
    </section>

    <section>
      <h2>type and size</h2>
      <div v-for="name in separatorTypes" :key="name" class="grid grid-cols-5 gap-4">
        <section v-for="step in separatorSizes" :key="step">
          <h3>{{ name }}, {{ step }}</h3>
          <Separator :type="name" :size="step" />
        </section>
      </div>
    </section>

    <section>
      <h2>the label stays centered over the line, whatever its size</h2>
      <div class="grid grid-cols-5 gap-4">
        <section v-for="step in separatorSizes" :key="step">
          <h3>{{ step }}</h3>
          <Separator :size="step" label="or" />
          <div class="flex h-24 justify-center">
            <Separator orientation="vertical" :size="step" label="or" />
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>position</h2>
      <div class="grid grid-cols-3 gap-6">
        <section v-for="name in separatorPositions" :key="name">
          <h3>{{ name }}</h3>
          <Separator :position="name" label="or" />
          <div class="flex h-28 justify-center">
            <Separator orientation="vertical" :position="name" label="or" />
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>color</h2>
      <div class="grid grid-cols-4 gap-6">
        <section>
          <h3>none, the border color</h3>
          <Separator size="md" />
        </section>
        <section v-for="name in themeColors" :key="name">
          <h3>{{ name }}</h3>
          <Separator :color="name" size="md" />
        </section>
      </div>
    </section>

    <section>
      <h2>vertical</h2>
      <div class="grid grid-cols-2 gap-6">
        <section>
          <h3>as tall as its row, even when the row centers its items</h3>
          <div class="flex items-center gap-4 border border-dashed p-4 text-sm">
            <div class="flex h-16 items-center bg-muted px-3">tall</div>
            <Separator orientation="vertical" />
            <span>short</span>
          </div>
        </section>
        <section>
          <h3>as tall as its container, outside a row</h3>
          <div class="h-24 border border-dashed p-4">
            <Separator orientation="vertical" />
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>the label stays in front of what is next to it</h2>
      <div class="flex w-72 flex-col text-sm">
        <div class="bg-muted p-3">Above</div>
        <Separator label="or" />
        <div class="bg-muted p-3">Below</div>
      </div>
    </section>

    <section>
      <h2>slot</h2>
      <Separator>
        <Badge label="New" size="xs" />
      </Separator>
    </section>
  </main>
</template>
