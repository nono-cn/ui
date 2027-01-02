<script setup lang="ts">
import { Button, Icon, Kbd, kbdSizes, kbdVariantNames, themeColors, useShortcut } from '@nono/ui'
import { ref } from 'vue'

const shortcuts = ['k', 'mod+k', 'mod+shift+p', 'alt+enter', 'escape', 'arrowup', 'space']
const shortcut = ref('mod+j')
const pressed = ref(0)

useShortcut(shortcut, () => pressed.value++)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Kbd</h1>

    <section>
      <h2>In a line of text</h2>
      <p>
        Press <Kbd shortcut="mod+k" /> to search, or <Kbd><Icon name="search" /></Kbd> with the
        mouse.
      </p>
    </section>

    <section>
      <h2>shortcut</h2>
      <div class="flex flex-wrap gap-3">
        <Kbd v-for="keys in shortcuts" :key="keys" :shortcut="keys" />
      </div>
    </section>

    <section>
      <h2>A shortcut that changes, and works: pressed {{ pressed }} times</h2>
      <div class="flex items-center gap-3">
        <Kbd :shortcut="shortcut" />
        <Button label="Use mod+j" size="sm" variant="outline" @click="shortcut = 'mod+j'" />
        <Button label="Use alt+j" size="sm" variant="outline" @click="shortcut = 'alt+j'" />
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <div v-for="variant in kbdVariantNames" :key="variant" class="flex flex-wrap gap-3">
        <Kbd
          v-for="color in themeColors"
          :key="color"
          :variant="variant"
          :color="color"
          shortcut="mod+k"
        />
      </div>
    </section>

    <section>
      <h2>color: a token of your own, and one that does not exist</h2>
      <div class="flex gap-3 [--brand:oklch(0.6_0.2_320)]">
        <Kbd color="brand" shortcut="mod+k" />
        <Kbd color="missing" shortcut="mod+k" />
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="flex items-center gap-3">
        <template v-for="size in kbdSizes" :key="size">
          <Kbd :size="size" shortcut="k" />
          <Kbd :size="size" shortcut="mod+k" />
          <Kbd :size="size"><Icon name="search" /></Kbd>
        </template>
      </div>
    </section>

    <section>
      <h2>Slot default</h2>
      <div class="flex items-center gap-3">
        <Kbd>Fn</Kbd>
        <Kbd><Icon name="chevronUp" /></Kbd>
        <Kbd shortcut="mod+k">
          <template #default="{ text }">{{ text }} twice</template>
        </Kbd>
      </div>
    </section>

    <section>
      <h2>Without shortcut or slot: an empty key</h2>
      <div class="flex gap-3">
        <Kbd />
      </div>
    </section>

    <section>
      <h2>ui and attrs: both reach the root</h2>
      <div class="flex gap-3">
        <Kbd shortcut="mod+k" :ui="{ root: () => ({ class: 'rounded-full px-2' }) }" />
        <Kbd shortcut="mod+k" title="Search" class="normal-case shadow-sm" />
      </div>
    </section>
  </main>
</template>
