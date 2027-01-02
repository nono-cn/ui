<script setup lang="ts">
import { AspectRatio } from '@nono/ui'
import { ref } from 'vue'

const ratios = { '1': 1, '16 / 9': 16 / 9, '4 / 3': 4 / 3, '9 / 16': 9 / 16 }
const ratio = ref(1.5)

const image =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="skyblue"/><circle cx="300" cy="80" r="40" fill="gold"/><path d="M0 300 140 120 260 300Z" fill="seagreen"/><path d="M160 300 280 170 400 300Z" fill="green"/></svg>',
  )
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">AspectRatio</h1>

    <section>
      <h2>ratio</h2>
      <div class="flex items-start gap-3">
        <AspectRatio
          v-for="(value, name) in ratios"
          :key="name"
          :ratio="value"
          class="grid w-32 place-items-center rounded-md bg-muted"
        >
          {{ name }}
        </AspectRatio>
      </div>
    </section>

    <section>
      <h2>A ratio that changes: {{ ratio }}</h2>
      <input v-model.number="ratio" type="range" min="0.5" max="3" step="0.1" class="w-64" />
      <AspectRatio :ratio="ratio" class="w-64 rounded-md bg-muted" />
    </section>

    <section>
      <h2>An image that covers the box: its own ratio is 4 / 3</h2>
      <AspectRatio :ratio="16 / 9" class="w-64">
        <img :src="image" alt="Mountains" class="size-full rounded-md object-cover" />
      </AspectRatio>
    </section>

    <section>
      <h2>In a row, with a width of its own, next to a text</h2>
      <div class="flex w-96 gap-3 rounded-md border p-2">
        <AspectRatio :ratio="16 / 9" class="w-40">
          <img :src="image" alt="Mountains" class="size-full object-cover" />
        </AspectRatio>
        <p>In a row it needs a width, or it is only as wide as its content.</p>
      </div>
    </section>

    <section>
      <h2>In a row, next to a taller text</h2>
      <div class="flex w-96 gap-3 rounded-md border p-2">
        <AspectRatio :ratio="16 / 9" class="w-40 rounded-md bg-muted" />
        <p>
          The box keeps its ratio, whatever the height of what is next to it, even with a text as
          long as this one, which takes more lines than the box is tall.
        </p>
      </div>
    </section>

    <section>
      <h2>In a grid</h2>
      <div class="grid w-96 grid-cols-3 gap-3">
        <AspectRatio v-for="n in 6" :key="n" class="grid place-items-center rounded-md bg-muted">
          {{ n }}
        </AspectRatio>
      </div>
    </section>

    <section>
      <h2>ui and attrs: both reach the root</h2>
      <div class="flex gap-3">
        <AspectRatio :ui="{ root: () => ({ class: 'w-24 rounded-full bg-primary' }) }" />
        <AspectRatio title="A title" class="w-24 rounded-xl border shadow-md" />
      </div>
    </section>

    <div class="flex gap-3">
      <AspectRatio :ratio="16 / 9" class="w-40">
        <img class="size-full object-cover" />
      </AspectRatio>
      <p>Texto al lado</p>
    </div>
  </main>
</template>
