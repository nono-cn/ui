<script setup lang="ts">
import { ref } from 'vue'
import {
  Icon,
  IconTile,
  iconTileDefaults,
  iconTileSizes,
  iconTileVariantNames,
  themeColors,
  type IconTileSize,
  type IconTileVariant,
} from '@nono/ui'

const icon = ref(true)
const variant = ref<IconTileVariant>(iconTileDefaults.variant)
const color = ref<string>(iconTileDefaults.color)
const size = ref<IconTileSize>(iconTileDefaults.size)
const defaultSlot = ref(false)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">IconTile</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          <input v-model="icon" type="checkbox" /> icon
        </label>
        <label class="flex items-center gap-2">
          variant
          <select v-model="variant" class="rounded border bg-background px-2 py-1">
            <option v-for="name in iconTileVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          color
          <select v-model="color" class="rounded border bg-background px-2 py-1">
            <option v-for="name in themeColors" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="name in iconTileSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          <input v-model="defaultSlot" type="checkbox" /> default slot
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <IconTile :icon="icon ? 'heart' : undefined" :variant="variant" :color="color" :size="size">
          <template v-if="defaultSlot" #default>AL</template>
        </IconTile>
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <section v-for="variantName in iconTileVariantNames" :key="variantName">
        <h3>{{ variantName }}</h3>
        <div class="flex flex-wrap items-center gap-4">
          <IconTile
            v-for="name in themeColors"
            :key="name"
            icon="heart"
            :variant="variantName"
            :color="name"
          />
        </div>
      </section>
    </section>

    <section>
      <h2>size</h2>
      <div
        v-for="variantName in iconTileVariantNames"
        :key="variantName"
        class="flex flex-wrap items-center gap-4"
      >
        <IconTile
          v-for="name in iconTileSizes"
          :key="name"
          icon="heart"
          :variant="variantName"
          :size="name"
        />
      </div>
    </section>

    <section>
      <h2>examples</h2>
      <div class="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <section>
          <h3>default slot: a text, and an icon that takes the tile's icon size</h3>
          <div class="flex items-center gap-4">
            <IconTile variant="soft" color="primary">AL</IconTile>
            <IconTile variant="soft" color="primary"><Icon name="check" size="xs" /></IconTile>
          </div>
        </section>

        <section>
          <h3>without icon</h3>
          <div class="flex"><IconTile /></div>
        </section>

        <section>
          <h3>in a line of text</h3>
          <p>Before <IconTile icon="heart" size="xs" /> after</p>
        </section>
      </div>
    </section>
  </main>
</template>
