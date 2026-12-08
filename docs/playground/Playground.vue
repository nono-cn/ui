<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  FormField,
  Slider,
  sliderSizes,
  type SliderChangeDetails,
  type SliderCommitDetails,
  type SliderExpose,
} from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'
import { exampleColors } from '@docs/config/colors'

const volume = ref(40)
const price = ref([200, 800])
const log = ref<string[]>([])
const slider = ref<SliderExpose>()

function onChange(value: number | number[], details: SliderChangeDetails) {
  log.value = [`change ${value} (${details.reason}, thumb ${details.thumb})`, ...log.value].slice(
    0,
    6,
  )
}

function onCommit(value: number | number[], details: SliderCommitDetails) {
  log.value = [`commit ${value} (${details.reason})`, ...log.value].slice(0, 6)
}
</script>

<template>
  <main class="docs-preview mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: v-model</h2>
      <Slider v-model="volume" aria-label="Volume" />
      <span class="text-sm text-muted-foreground">volume = {{ volume }}</span>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: range with format</h2>
      <Slider
        v-model="price"
        aria-label="Price"
        :max="1000"
        :step="10"
        :min-steps-between-thumbs="5"
        :format="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }"
        :thumb-labels="['Minimum price', 'Maximum price']"
      />
      <span class="text-sm text-muted-foreground">price = {{ price }}</span>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: three thumbs</h2>
      <Slider
        :default-value="[10, 40, 80]"
        aria-label="Alert thresholds"
        :step="10"
        :format="{ style: 'unit', unit: 'percent' }"
        :thumb-labels="['Low', 'Medium', 'High']"
      />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: colors</h2>
      <div class="grid grid-cols-2 gap-x-8 gap-y-4">
        <Slider
          v-for="color in exampleColors"
          :key="color"
          :color="color"
          :default-value="60"
          :aria-label="color"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: sizes</h2>
      <div class="flex flex-col gap-4">
        <div v-for="size in sliderSizes" :key="size" class="flex items-center gap-4 text-sm">
          <span class="w-6">{{ size }}</span>
          <Slider :size="size" :default-value="60" :aria-label="size" />
        </div>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: vertical</h2>
      <div class="flex h-48 gap-8">
        <Slider orientation="vertical" :default-value="60" aria-label="Bass" />
        <Slider orientation="vertical" :default-value="30" aria-label="Treble" color="success" />
        <Slider
          orientation="vertical"
          :default-value="[20, 70]"
          aria-label="Band"
          :thumb-labels="['Low', 'High']"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: inverted</h2>
      <Slider inverted :default-value="30" aria-label="Inverted" />
      <div dir="rtl">
        <Slider inverted :default-value="30" aria-label="Inverted, right to left" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: form field</h2>
      <FormField label="Brightness" description="How bright the screen is." size="lg" required>
        <Slider :default-value="70" :format="{ style: 'unit', unit: 'percent' }" />
      </FormField>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: slots</h2>
      <Slider :default-value="40" aria-label="Volume" size="xl" class="pt-6">
        <template #thumb="{ thumbValue }">
          <span
            class="absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded bg-foreground px-1.5 py-0.5 text-xs text-background"
          >
            {{ thumbValue }}
          </span>
        </template>
      </Slider>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: states</h2>
      <Slider :default-value="60" aria-label="Read-only" read-only />
      <Slider :default-value="60" aria-label="Disabled" disabled />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: events and expose</h2>
      <Slider
        ref="slider"
        :default-value="[20, 60]"
        aria-label="Events"
        :thumb-labels="['From', 'To']"
        @value-change="onChange"
        @value-commit="onCommit"
      />
      <div class="flex gap-2">
        <Button size="sm" variant="outline" label="Set 30–50" @click="slider?.setValue([30, 50])" />
        <Button size="sm" variant="outline" label="Focus second" @click="slider?.focus(1)" />
      </div>
      <ul class="font-mono text-xs text-muted-foreground">
        <li v-for="(line, index) in log" :key="index">{{ line }}</li>
      </ul>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slider: ui</h2>
      <Slider
        :default-value="50"
        aria-label="Custom"
        :ui="{
          track: () => ({ class: 'h-3 bg-primary/15' }),
          indicator: () => ({ class: 'bg-linear-to-r from-info to-primary' }),
          thumb: ({ dragging }) => ({ class: dragging ? 'scale-125 rounded-md' : 'rounded-md' }),
        }"
      />
    </section>
  </main>
</template>
