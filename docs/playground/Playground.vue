<script setup lang="ts">
import { ref } from 'vue'
import { Badge, Button, Item, Marquee } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const stack = ['Vue', 'Vite', 'Tailwind', 'TypeScript', 'Vitest', 'Playwright']
const events = [
  { label: 'Deploy finished', description: 'main · 2 minutes ago', icon: 'check' },
  { label: 'Review requested', description: '#89 · 5 minutes ago', icon: 'eye' },
  { label: 'Build failed', description: 'feat/marquee · 9 minutes ago', icon: 'x' },
] as const
const marqueePaused = ref(false)
const marqueeDuration = ref(20)
</script>

<template>
  <main class="docs-preview mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Marquee: badges</h2>
      <Marquee>
        <Badge v-for="name in stack" :key="name" :label="name" variant="outline" />
      </Marquee>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Marquee: two rows, opposite directions</h2>
      <Marquee :duration="30">
        <Badge v-for="name in stack" :key="name" :label="name" color="primary" />
      </Marquee>
      <Marquee :duration="30" reverse>
        <Badge v-for="name in stack" :key="name" :label="name" color="success" variant="soft" />
      </Marquee>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Marquee: paused and duration</h2>
      <Marquee :paused="marqueePaused" :duration="marqueeDuration" :pause-on-hover="false">
        <Badge v-for="name in stack" :key="name" :label="name" variant="outline" />
      </Marquee>
      <div class="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          :label="marqueePaused ? 'Play' : 'Pause'"
          @click="marqueePaused = !marqueePaused"
        />
        <Button size="sm" variant="outline" label="Faster" @click="marqueeDuration = 8" />
        <Button size="sm" variant="outline" label="Slower" @click="marqueeDuration = 40" />
      </div>
      <span class="text-sm text-muted-foreground">duration = {{ marqueeDuration }}s</span>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Marquee: vertical</h2>
      <Marquee orientation="vertical" class="h-56" gap="0.75rem">
        <Item
          v-for="event in events"
          :key="event.label"
          v-bind="event"
          variant="outline"
          size="sm"
          class="w-72"
        />
      </Marquee>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Marquee: no fade, wide gap</h2>
      <Marquee :fade="false" gap="3rem" :repeat="2">
        <span v-for="name in stack" :key="name" class="text-2xl font-semibold">{{ name }}</span>
      </Marquee>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Marquee: ui</h2>
      <Marquee
        :ui="{
          root: () => ({ class: 'rounded-lg border border-border py-3' }),
          item: ({ clone }) => ({ class: clone ? 'opacity-50' : '' }),
        }"
      >
        <Badge v-for="name in stack" :key="name" :label="name" />
      </Marquee>
    </section>
  </main>
</template>
