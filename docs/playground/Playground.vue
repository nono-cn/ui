<script setup lang="ts">
import { Icon } from '@nono/ui'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:items-start [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Icon</h1>

    <section>
      <h2>Base: outlined, with round ends and joins</h2>
      <Icon name="heart" />
    </section>

    <section>
      <h2>Its lines are in its own text color</h2>
      <Icon name="heart" class="text-muted-foreground" />
    </section>

    <section>
      <h2>In a line of text</h2>
      <p>Before <Icon name="heart" /> after</p>
    </section>

    <section>
      <h2>It does not shrink, in 12rem</h2>
      <div class="flex w-48 items-center gap-2 rounded-md border p-2">
        <Icon name="heart" />
        <span class="w-full shrink-0">A text as wide as the box</span>
      </div>
    </section>
  </main>
</template>
