<script setup lang="ts">
import { Status, statusSizes, themeColors } from '@nono/ui'

const members = [
  { name: 'Ada Lovelace', color: 'success', label: 'Online' },
  { name: 'Grace Hopper', color: 'warning', label: 'Away' },
  { name: 'Alan Turing', color: 'neutral', label: 'Offline' },
]

const services = [
  { name: 'API', color: 'success', text: 'Operational', pulse: false },
  { name: 'Database', color: 'warning', text: 'Degraded', pulse: false },
  { name: 'Webhooks', color: 'error', text: 'Down', pulse: true },
]
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Status</h1>

    <section>
      <h2>color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-4">
        <div
          v-for="color in [...themeColors, 'custom']"
          :key="color"
          class="flex flex-col gap-4"
          style="--custom: #db2777"
        >
          <h3>{{ color }}</h3>
          <div class="flex items-center gap-3">
            <Status :color="color" size="xl" />
            <Status :color="color" size="xl" icon="check" />
            <Status :color="color" size="xl" pulse />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-3 xl:grid-cols-5">
        <div v-for="size in statusSizes" :key="size" class="flex flex-col gap-4">
          <h3>{{ size }}</h3>
          <div class="flex items-center gap-3">
            <Status :size="size" color="success" />
            <Status :size="size" color="success" icon="check" />
            <Status :size="size" color="success" pulse />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>pulse, icon and default slot</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-5">
        <div class="flex flex-col gap-4">
          <h3>pulse</h3>
          <Status color="success" size="xl" pulse />
        </div>
        <div class="flex flex-col gap-4">
          <h3>icon</h3>
          <Status color="error" size="xl" icon="x" />
        </div>
        <div class="flex flex-col gap-4">
          <h3>pulse behind the icon</h3>
          <Status color="error" size="xl" icon="x" pulse />
        </div>
        <div class="flex flex-col gap-4">
          <h3>default slot</h3>
          <Status color="error" size="xl">
            <span class="text-[10px] leading-none font-medium">3</span>
          </Status>
        </div>
        <div class="flex flex-col gap-4">
          <h3>pulse behind the slot</h3>
          <Status color="error" size="xl" pulse>
            <span class="text-[10px] leading-none font-medium">3</span>
          </Status>
        </div>
      </div>
    </section>

    <section>
      <h2>in use</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h3>aria-label: the dot alone tells the state, so it is announced as an image</h3>
          <ul class="flex flex-col gap-2 text-sm">
            <li v-for="member in members" :key="member.name" class="flex items-center gap-2">
              <Status :color="member.color" :aria-label="member.label" />
              {{ member.name }}
            </li>
          </ul>
        </div>
        <div class="flex flex-col gap-4">
          <h3>no name: the text tells the state, so screen readers skip the dot</h3>
          <ul class="flex flex-col gap-2 text-sm">
            <li v-for="service in services" :key="service.name" class="flex justify-between gap-4">
              {{ service.name }}
              <span class="flex items-center gap-2">
                <Status :color="service.color" :pulse="service.pulse" />
                {{ service.text }}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </main>
</template>
