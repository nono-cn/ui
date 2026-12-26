<script setup lang="ts">
import { Icon, Kbd, kbdSizes, kbdVariantNames, themeColors } from '@nono/ui'

const shortcuts = ['k', 'mod+k', 'mod+shift+k', 'alt+enter', 'escape', 'arrowup']
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Kbd</h1>

    <section>
      <h2>shortcut</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="shortcut in shortcuts" :key="shortcut" class="flex flex-col gap-2">
          <h3>{{ shortcut }}</h3>
          <Kbd :shortcut="shortcut" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>none: an empty kbd</h3>
          <Kbd />
        </div>
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in kbdVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Kbd
              v-for="color in themeColors"
              :key="color"
              shortcut="mod+k"
              :variant="variant"
              :color="color"
            />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="size in kbdSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Kbd shortcut="k" :size="size" />
            <Kbd shortcut="mod+shift+k" :size="size" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>in a sentence</h3>
          <p class="text-sm">Press <Kbd shortcut="mod+k" /> to search</p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>does not shrink</h3>
          <div class="flex w-48 items-center gap-3 border border-dashed p-2">
            <span class="min-w-0 truncate text-sm">Search in every project</span>
            <Kbd shortcut="mod+shift+k" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>default slot</h3>
          <Kbd shortcut="mod+k">
            <template #default="{ text }"><Icon name="search" size="xs" />{{ text }}</template>
          </Kbd>
        </div>
      </div>
    </section>
  </main>
</template>
