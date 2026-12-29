<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon, iconNames, iconSizes, themeColors, type IconName, type IconSize } from '@nono/ui'

const strokes = [1, 1.5, 2, 2.5, 3]

const name = ref<IconName>('heart')
const size = ref<IconSize>('xl')
const color = ref('currentColor')
const stroke = ref(2)
const search = ref('')

const found = computed(() =>
  iconNames.filter((option) => option.toLowerCase().includes(search.value.trim().toLowerCase())),
)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Icon</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          name
          <select v-model="name" class="rounded border bg-background px-2 py-1">
            <option v-for="option in iconNames" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="option in iconSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          color
          <select v-model="color" class="rounded border bg-background px-2 py-1">
            <option>currentColor</option>
            <option v-for="option in themeColors" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          stroke
          <input v-model.number="stroke" type="range" min="0.5" max="4" step="0.25" />
          {{ stroke }}
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Icon :name="name" :size="size" :color="color" :stroke="stroke" />
      </div>
    </section>

    <section>
      <h2>sizes</h2>
      <div class="flex flex-wrap items-end gap-8">
        <div
          v-for="option in iconSizes"
          :key="option"
          class="flex flex-col items-center gap-2 text-sm text-muted-foreground"
        >
          <Icon name="star" :size="option" /> {{ option }}
        </div>
      </div>
    </section>

    <section>
      <h2>colors</h2>
      <div class="flex flex-wrap items-end gap-8">
        <div
          v-for="option in themeColors"
          :key="option"
          class="flex flex-col items-center gap-2 text-sm text-muted-foreground"
        >
          <Icon name="heart" size="xl" :color="option" /> {{ option }}
        </div>
      </div>
      <h3>without color, it takes the one of the text around it</h3>
      <div class="flex flex-wrap items-center gap-8 text-sm">
        <p class="flex items-center gap-2"><Icon name="lock" size="sm" /> Only you can see this</p>
        <p class="flex items-center gap-2 text-muted-foreground">
          <Icon name="lock" size="sm" /> Only you can see this
        </p>
        <p class="flex items-center gap-2 text-error">
          <Icon name="lock" size="sm" /> Only you can see this
        </p>
      </div>
    </section>

    <section>
      <h2>stroke</h2>
      <div class="flex flex-wrap items-end gap-8">
        <div
          v-for="option in strokes"
          :key="option"
          class="flex flex-col items-center gap-2 text-sm text-muted-foreground"
        >
          <Icon name="search" size="xl" :stroke="option" /> {{ option }}
        </div>
      </div>
    </section>

    <section>
      <h2>does not shrink</h2>
      <div class="flex w-56 items-center gap-3 rounded-lg border border-dashed p-3">
        <Icon name="user" size="lg" />
        <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
      </div>
    </section>

    <section>
      <h2>names, {{ found.length }}</h2>
      <input
        v-model="search"
        type="search"
        aria-label="Search icons"
        placeholder="Search icons"
        class="w-56 rounded border bg-background px-2 py-1 text-sm"
      />
      <div class="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3 md:grid-cols-4">
        <div v-for="option in found" :key="option" class="flex items-center gap-2">
          <Icon :name="option" /> {{ option }}
        </div>
      </div>
    </section>
  </main>
</template>
