<script setup lang="ts">
import { ref } from 'vue'
import { Status, statusSizes, themeColors, type StatusSize } from '@nono/ui'

const color = ref('success')
const size = ref<StatusSize>('xl')
const pulse = ref(true)
const icon = ref(false)

const toggles = { pulse, icon }
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Status</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          color
          <select v-model="color" class="rounded border bg-background px-2 py-1">
            <option v-for="option in themeColors" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="option in statusSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label v-for="(toggle, name) in toggles" :key="name" class="flex items-center gap-2">
          <input v-model="toggle.value" type="checkbox" /> {{ name }}
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Status :color="color" :size="size" :pulse="pulse" :icon="icon ? 'check' : undefined" />
      </div>
    </section>

    <section>
      <h2>colors</h2>
      <section>
        <h3>dot</h3>
        <div class="flex flex-wrap items-center gap-6 text-sm">
          <span v-for="name in themeColors" :key="name" class="flex items-center gap-2">
            <Status :color="name" size="xl" /> {{ name }}
          </span>
        </div>
      </section>
      <section>
        <h3>icon</h3>
        <div class="flex flex-wrap items-center gap-6 text-sm">
          <span v-for="name in themeColors" :key="name" class="flex items-center gap-2">
            <Status :color="name" size="xl" icon="check" /> {{ name }}
          </span>
        </div>
      </section>
      <section>
        <h3>pulse</h3>
        <div class="flex flex-wrap items-center gap-6 text-sm">
          <span v-for="name in themeColors" :key="name" class="flex items-center gap-2">
            <Status :color="name" size="xl" pulse /> {{ name }}
          </span>
        </div>
      </section>
    </section>

    <section>
      <h2>sizes</h2>
      <div class="flex flex-wrap items-center gap-6 text-sm">
        <span v-for="option in statusSizes" :key="option" class="flex items-center gap-2">
          <Status :size="option" />
          <Status :size="option" icon="check" />
          {{ option }}
        </span>
      </div>
    </section>

    <section>
      <h2>in a line of text</h2>
      <p class="text-sm">Ada Lovelace <Status color="success" /> Online</p>
    </section>

    <section>
      <h2>in a narrow row, it does not shrink</h2>
      <div class="flex w-56 items-center gap-3 rounded-lg border border-dashed p-2 text-sm">
        <Status color="success" size="xl" />
        <span class="min-w-0 truncate">Ada Lovelace, team lead of the design system</span>
      </div>
    </section>

    <section>
      <h2>slot</h2>
      <div class="flex items-center gap-6">
        <Status color="warning" size="xl"><span class="size-1.5 bg-current" /></Status>
        <Status color="error" size="xl" pulse>
          <span class="size-1.5 rounded-full bg-current" />
        </Status>
      </div>
    </section>

    <section>
      <h2>for screen readers</h2>
      <div class="flex items-center gap-6 text-sm">
        <span class="flex items-center gap-2">
          <Status color="success" aria-label="Online" /> an image named "Online"
        </span>
        <span class="flex items-center gap-2"><Status color="success" /> hidden</span>
      </div>
    </section>
  </main>
</template>
