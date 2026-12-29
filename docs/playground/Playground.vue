<script setup lang="ts">
import { computed, ref } from 'vue'
import { AspectRatio } from '@nono/ui'

const ratios = [
  { name: '1', ratio: 1 },
  { name: '16 / 9', ratio: 16 / 9 },
  { name: '4 / 3', ratio: 4 / 3 },
  { name: '3 / 4', ratio: 3 / 4 },
  { name: '21 / 9', ratio: 21 / 9 },
]

const width = ref(16)
const height = ref(9)
const boxWidth = ref(320)

const ratio = computed(() => width.value / height.value)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">AspectRatio</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          ratio
          <input
            v-model.number="width"
            type="number"
            aria-label="ratio width"
            class="w-16 rounded border bg-background px-2 py-1"
          />
          /
          <input
            v-model.number="height"
            type="number"
            aria-label="ratio height"
            class="w-16 rounded border bg-background px-2 py-1"
          />
        </label>
        <label class="flex items-center gap-2">
          width of its parent
          <input v-model.number="boxWidth" type="range" min="80" max="700" /> {{ boxWidth }}px
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <div :style="{ width: `${boxWidth}px` }">
          <AspectRatio :ratio="ratio" class="border bg-muted">
            <div class="absolute inset-0 flex items-center justify-center text-sm">
              {{ width }} / {{ height }}
            </div>
          </AspectRatio>
        </div>
      </div>
    </section>

    <section>
      <h2>ratios, at the same width</h2>
      <div class="flex flex-wrap items-start gap-4">
        <div v-for="option in ratios" :key="option.name" class="w-36">
          <AspectRatio :ratio="option.ratio" class="border bg-muted">
            <div class="absolute inset-0 flex items-center justify-center text-sm">
              {{ option.name }}
            </div>
          </AspectRatio>
        </div>
      </div>
    </section>

    <section>
      <h2>a ratio that is not valid looks like 1</h2>
      <div class="flex flex-wrap items-start gap-4">
        <div v-for="option in [0, -1, Infinity, NaN]" :key="String(option)" class="w-24">
          <AspectRatio :ratio="option" class="border bg-muted">
            <div class="absolute inset-0 flex items-center justify-center text-sm">
              {{ option }}
            </div>
          </AspectRatio>
        </div>
      </div>
    </section>

    <section>
      <h2>it keeps its ratio</h2>
      <section>
        <h3>with taller content, which overflows</h3>
        <div class="mb-16 w-48">
          <AspectRatio :ratio="16 / 9" class="bg-muted">
            <div class="h-40 w-24 border border-dashed p-2 text-sm">taller content</div>
          </AspectRatio>
        </div>
      </section>
      <section>
        <h3>beside a taller sibling</h3>
        <div class="flex w-80 gap-4 rounded-lg border border-dashed p-2">
          <AspectRatio :ratio="16 / 9" class="w-40 bg-muted" />
          <p class="h-32 text-sm">A taller sibling</p>
        </div>
      </section>
      <section>
        <h3>in a flex row without room, it does not shrink</h3>
        <div class="flex w-64 gap-4 rounded-lg border border-dashed p-2">
          <AspectRatio :ratio="16 / 9" class="w-40 bg-muted" />
          <p class="min-w-0 text-sm">A long text that wraps in the room that is left</p>
        </div>
      </section>
    </section>

    <section>
      <h2>slot, with content that fills it</h2>
      <div class="w-80">
        <AspectRatio :ratio="16 / 9">
          <div class="absolute inset-0 bg-linear-to-br from-info to-success" />
          <span class="absolute right-2 bottom-2 bg-background px-2 py-1 text-sm">A caption</span>
        </AspectRatio>
      </div>
    </section>
  </main>
</template>
