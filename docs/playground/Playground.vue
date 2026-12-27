<script setup lang="ts">
import { Time } from '@nono/ui'

const datetime = '2026-04-22T08:30:00Z'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Time</h1>

    <section>
      <h2>datetime</h2>
      <p>Published on <Time :datetime="datetime" />, in the text around it.</p>
    </section>

    <section>
      <h2>datetime invalid</h2>
      <p>Nothing between the brackets: [<Time datetime="not a date" />]</p>
    </section>

    <section>
      <h2>options</h2>
      <Time
        :datetime="datetime"
        :options="{ dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Tokyo' }"
      />
      <Time :datetime="datetime" :options="{ dateStyle: 'full', locale: 'es-ES' }" />
    </section>

    <section>
      <h2>default slot</h2>
      <Time v-slot="{ formatted }" :datetime="datetime">
        <strong>{{ formatted }}</strong>
      </Time>
    </section>
  </main>
</template>
