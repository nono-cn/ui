<script setup lang="ts">
import { Avatar, Badge, Button, Status, statusSizes } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const colors = ['primary', 'secondary', 'neutral', 'info', 'success', 'warning', 'error', '#db2777']

const states = [
  { color: 'success', label: 'Operational' },
  { color: 'info', label: 'Running' },
  { color: 'warning', label: 'Degraded' },
  { color: 'error', label: 'Down' },
  { color: 'neutral', label: 'Paused' },
]
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: colors</h2>
      <div class="flex flex-wrap items-center gap-6">
        <div v-for="color in colors" :key="color" class="flex items-center gap-2 text-sm">
          <Status :color="color" />
          <span>{{ color }}</span>
        </div>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: with text</h2>
      <div class="flex flex-col gap-2">
        <div v-for="state in states" :key="state.label" class="flex items-center gap-2 text-sm">
          <Status :color="state.color" />
          <span>{{ state.label }}</span>
        </div>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: sizes</h2>
      <div class="flex flex-wrap items-center gap-6">
        <div v-for="size in statusSizes" :key="size" class="flex items-center gap-2 text-sm">
          <Status color="info" :size="size" />
          <span>{{ size }}</span>
        </div>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: pulse</h2>
      <div class="flex flex-wrap items-center gap-6">
        <div v-for="size in statusSizes" :key="size" class="flex items-center gap-2 text-sm">
          <Status color="success" :size="size" pulse />
          <span>Live · {{ size }}</span>
        </div>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: icon and slot</h2>
      <div class="flex flex-wrap items-center gap-6">
        <Status color="primary" size="xl" icon="plus" />
        <Status color="success" size="xl" icon="check" />
        <Status color="error" size="xl" icon="x" />
        <Status color="warning" size="xl">
          <span class="text-[0.5rem] leading-none font-bold">!</span>
        </Status>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: custom size and ring</h2>
      <div class="flex flex-wrap items-center gap-6">
        <Status color="success" :ui="{ root: () => ({ 'aria-label': 'a', class: 'size-4' }) }" />
        <Status color="info" :ui="{ root: () => ({ class: 'size-6' }) }" icon="plus" />
        <Status color="warning" :ui="{ root: () => ({ class: 'size-8' }) }" pulse />
        <Status color="error" :ui="{ root: () => ({ class: 'ring-2 ring-primary/40' }) }" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: composed</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Badge v-for="state in states" :key="state.label" variant="outline" color="neutral">
          <template #leading><Status :color="state.color" size="sm" /></template>
          {{ state.label }}
        </Badge>
      </div>
      <div class="flex flex-wrap items-center gap-4">
        <span class="relative inline-flex">
          <Avatar text="AL" aria-label="Ada Lovelace" size="lg" />
          <Status
            color="success"
            size="lg"
            aria-label="Online"
            class="absolute right-0 bottom-0 ring-2 ring-background"
          />
        </span>
        <span class="flex items-center gap-2 text-sm">
          <Status color="error" aria-label="Offline" />
          <span class="text-muted-foreground">(only dot, announced as "Offline")</span>
        </span>
      </div>
    </section>
  </main>
</template>
