<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Icon,
  Progress,
  progressAnimations,
  progressSizes,
  type ProgressState,
  themeColors,
} from '@nono/ui'

const value = ref(40)
const indeterminate = ref(false)
const showSlots = ref(true)

const longLabel = 'Uploading the photos of the summer to the shared folder of the family'

const photosLabel = (current: number | null) => `${current} of 12 photos`
const completeClass = ({ status }: ProgressState) => ({
  class: status === 'complete' ? 'text-(--success-text)' : '',
})
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Progress</h1>

    <section>
      <h2>Live value</h2>
      <div class="flex flex-wrap items-center gap-4">
        <input v-model.number="value" type="range" min="0" max="100" aria-label="Value" />
        <Button
          size="sm"
          variant="outline"
          :label="indeterminate ? 'Set a value' : 'Make indeterminate'"
          @click="indeterminate = !indeterminate"
        />
      </div>
      <div class="flex max-w-lg flex-col gap-2">
        <h3>Green when complete</h3>
        <Progress
          :value="indeterminate ? null : value"
          label="Uploading"
          show-value
          :ui="{ value: completeClass }"
        />
      </div>
    </section>

    <section>
      <h2>color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="color in themeColors" :key="color" class="flex flex-col gap-2">
          <h3>{{ color }}</h3>
          <Progress :value="60" :color="color" :aria-label="color" />
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="size in progressSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <Progress :value="60" :size="size" label="Uploading" show-value />
        </div>
      </div>
    </section>

    <section>
      <h2>animation</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="animation in progressAnimations" :key="animation" class="flex flex-col gap-2">
          <h3>{{ animation }}</h3>
          <Progress :animation="animation" label="Loading" />
          <div class="h-32">
            <Progress :animation="animation" orientation="vertical" aria-label="Loading" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>Direction: follows the live value</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>inverted</h3>
          <Progress :value="value" label="Time left" show-value inverted />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Right to left: normal and inverted</h3>
          <div dir="rtl" class="flex flex-col gap-2">
            <Progress :value="value" label="Files" show-value />
            <Progress :value="value" label="Files" show-value inverted />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>vertical: normal and inverted</h3>
          <div class="flex h-40 gap-12">
            <Progress :value="value" label="Battery" show-value orientation="vertical" />
            <Progress :value="value" label="Battery" show-value orientation="vertical" inverted />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>Content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>format: gigabytes, 2.4 of 8</h3>
          <Progress
            :value="2.4"
            :max="8"
            :format="{ style: 'unit', unit: 'gigabyte' }"
            label="Storage"
            show-value
          />
        </div>
        <div class="flex flex-col gap-2">
          <h3>getValueLabel: screen readers hear "3 of 12 photos"</h3>
          <Progress
            :value="3"
            :max="12"
            :get-value-label="photosLabel"
            label="Uploading photos"
            show-value
          />
        </div>
        <div class="flex max-w-60 flex-col gap-2">
          <h3>Long label</h3>
          <Progress :value="60" :label="longLabel" show-value />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Slots added and removed after mounting: do they follow?</h3>
          <Button
            size="sm"
            variant="outline"
            class="w-fit"
            :label="showSlots ? 'Remove the slots' : 'Add the slots'"
            @click="showSlots = !showSlots"
          />
          <Progress :value="value" aria-label="Backup">
            <template v-if="showSlots" #label>
              <span class="flex items-center gap-1"><Icon name="fileText" size="sm" />Backup</span>
            </template>
            <template v-if="showSlots" #value="{ text, status }">{{ text }}, {{ status }}</template>
          </Progress>
        </div>
        <div class="flex flex-col gap-2">
          <h3>ui.label, ui.track and ui.indicator</h3>
          <Progress
            :value="60"
            label="Backup"
            show-value
            :ui="{
              label: () => ({ class: 'uppercase' }),
              track: () => ({ class: 'rounded-none' }),
              indicator: () => ({ class: 'rounded-none' }),
            }"
          />
        </div>
      </div>
    </section>
  </main>
</template>
