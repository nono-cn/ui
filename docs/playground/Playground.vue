<script setup lang="ts">
import { Icon, iconNames, iconSizes, themeColors } from '@nono/ui'

const strokes = [1, 1.5, 2, '3']
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Icon</h1>

    <section>
      <h2>name</h2>
      <div class="grid grid-cols-3 gap-8 md:grid-cols-6 xl:grid-cols-9">
        <div v-for="name in iconNames" :key="name" class="flex flex-col items-center gap-2">
          <Icon :name="name" />
          <h3>{{ name }}</h3>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="flex flex-wrap items-end gap-8">
        <div v-for="size in iconSizes" :key="size" class="flex flex-col items-center gap-2">
          <Icon name="star" :size="size" />
          <h3>{{ size }}</h3>
        </div>
      </div>
    </section>

    <section>
      <h2>color</h2>
      <div class="flex flex-wrap gap-8" style="--custom: #db2777">
        <div
          v-for="color in ['currentColor', ...themeColors, 'custom']"
          :key="color"
          class="flex flex-col items-center gap-2"
        >
          <Icon name="heart" size="xl" :color="color" />
          <h3>{{ color }}</h3>
        </div>
      </div>
    </section>

    <section>
      <h2>stroke</h2>
      <div class="flex flex-wrap gap-8">
        <div v-for="stroke in strokes" :key="stroke" class="flex flex-col items-center gap-2">
          <Icon name="search" size="xl" :stroke="stroke" />
          <h3>{{ stroke }}</h3>
        </div>
      </div>
    </section>

    <section>
      <h2>in use</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h3>aria-label: the icon alone tells the state, so it is announced as an image</h3>
          <p class="flex items-center gap-2 text-sm">
            Ada Lovelace
            <Icon name="success" size="sm" color="success" aria-label="Verified" />
          </p>
        </div>
        <div class="flex flex-col gap-4">
          <h3>no name: the text says it, so screen readers skip the icon, in the text's color</h3>
          <p class="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="lock" size="sm" />
            Only you can see this
          </p>
        </div>
      </div>
    </section>
  </main>
</template>
