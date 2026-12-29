<script setup lang="ts">
import { ref } from 'vue'
import {
  Icon,
  IconTile,
  iconTileSizes,
  iconTileVariantNames,
  themeColors,
  type IconName,
  type IconTileSize,
  type IconTileVariant,
} from '@nono/ui'

const icons: IconName[] = ['heart', 'folder', 'user', 'check']

const icon = ref<IconName>('heart')
const variant = ref<IconTileVariant>('outline')
const color = ref('neutral')
const size = ref<IconTileSize>('md')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">IconTile</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>
          icon
          <select v-model="icon">
            <option v-for="name in icons" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          variant
          <select v-model="variant">
            <option v-for="name in iconTileVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          color
          <select v-model="color">
            <option v-for="name in themeColors" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          size
          <select v-model="size">
            <option v-for="name in iconTileSizes" :key="name">{{ name }}</option>
          </select>
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <IconTile :icon="icon" :variant="variant" :color="color" :size="size" />
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <div v-for="name in iconTileVariantNames" :key="name" class="flex items-center gap-4">
        <h3 class="w-16">{{ name }}</h3>
        <IconTile
          v-for="token in themeColors"
          :key="token"
          icon="heart"
          :variant="name"
          :color="token"
        />
      </div>
    </section>

    <section>
      <h2>size: the tile, its icon and the gap of frame</h2>
      <div v-for="name in ['outline', 'frame'] as const" :key="name" class="flex items-end gap-4">
        <h3 class="w-16">{{ name }}</h3>
        <IconTile
          v-for="step in iconTileSizes"
          :key="step"
          icon="heart"
          :variant="name"
          :size="step"
        />
      </div>
    </section>

    <section>
      <h2>in its container</h2>
      <h3>centered in its line of text</h3>
      <p>Saved in <IconTile icon="folder" size="xs" /> Reports</p>
      <h3>it does not shrink</h3>
      <div class="flex w-56 items-center gap-3 border border-dashed p-2">
        <IconTile icon="user" variant="soft" color="primary" />
        <span>A long text that takes all the space it can get</span>
      </div>
    </section>

    <section>
      <h2>default slot</h2>
      <div class="flex items-center gap-10">
        <section>
          <h3>a text</h3>
          <IconTile variant="soft" color="info"><b>42</b></IconTile>
        </section>
        <section>
          <h3>an xs icon takes the tile's size</h3>
          <IconTile><Icon name="heart" size="xs" /></IconTile>
        </section>
        <section>
          <h3>nothing</h3>
          <IconTile />
        </section>
      </div>
    </section>
  </main>
</template>
