<script setup lang="ts">
import { ref } from 'vue'
import {
  Avatar,
  Button,
  Chip,
  Icon,
  IconTile,
  chipPositions,
  chipSizes,
  iconSizes,
  iconTileSizes,
  iconTileVariantNames,
  icons,
  themeColors,
  type IconName,
} from '@nono/ui'

const names = Object.keys(icons) as IconName[]
const strokes = [1, 1.5, 2, 3]

const show = ref(true)
const count = ref(3)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Icon</h1>

    <section>
      <h2>name: {{ names.length }} icons</h2>
      <div class="grid grid-cols-3 gap-4 md:grid-cols-6 xl:grid-cols-9">
        <div v-for="name in names" :key="name" class="flex flex-col items-center gap-2">
          <Icon :name="name" />
          <span class="text-xs text-muted-foreground">{{ name }}</span>
        </div>
      </div>
    </section>

    <section>
      <h2>color, size and stroke</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>color</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Icon v-for="color in themeColors" :key="color" name="heart" :color="color" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>no color: the one of the text</h3>
          <p class="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="info" size="sm" /> Saved a minute ago
          </p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>size</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Icon v-for="size in iconSizes" :key="size" name="heart" :size="size" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>stroke: {{ strokes.join(', ') }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Icon v-for="stroke in strokes" :key="stroke" name="heart" size="xl" :stroke="stroke" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>does not shrink</h3>
          <div class="flex w-48 items-center gap-3 border border-dashed p-2">
            <Icon name="user" size="lg" />
            <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design</span>
          </div>
        </div>
      </div>
    </section>

    <h1 class="text-2xl font-semibold">IconTile</h1>

    <section>
      <h2>variant and color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in iconTileVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <IconTile
              v-for="color in themeColors"
              :key="color"
              icon="heart"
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
        <div v-for="size in iconTileSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <IconTile :size="size" icon="heart" />
            <IconTile :size="size" icon="heart" variant="frame" />
            <IconTile :size="size" icon="heart" variant="solid" color="primary" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>default slot: text, and an icon that takes the tile's size</h3>
          <div class="flex flex-wrap items-center gap-2">
            <IconTile variant="soft" color="info"><b class="text-sm">3</b></IconTile>
            <IconTile variant="soft" color="info"><Icon name="star" size="xs" /></IconTile>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>in a line of text</h3>
          <p class="text-sm">Saved in <IconTile icon="folder" size="xs" /> Reports</p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>does not shrink</h3>
          <div class="flex w-48 items-center gap-3 border border-dashed p-2">
            <IconTile icon="fileText" />
            <span class="min-w-0 truncate text-sm">Quarterly report of the design team</span>
          </div>
        </div>
      </div>
    </section>

    <h1 class="text-2xl font-semibold">Chip</h1>

    <section>
      <h2>color and size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>color</h3>
          <div class="flex flex-wrap items-center gap-6">
            <Chip v-for="color in themeColors" :key="color" :color="color" text="3">
              <Avatar />
            </Chip>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>size</h3>
          <div class="flex flex-wrap items-center gap-6">
            <Chip v-for="size in chipSizes" :key="size" :size="size"><Avatar /></Chip>
          </div>
          <div class="flex flex-wrap items-center gap-6 pt-2">
            <Chip v-for="size in chipSizes" :key="size" :size="size" text="3"><Avatar /></Chip>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>position: dot, long text and inset</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-4">
        <div v-for="position in chipPositions" :key="position" class="flex flex-col gap-4">
          <h3>{{ position }}</h3>
          <div class="flex flex-wrap items-center gap-10 px-4">
            <Chip :position="position"><Avatar /></Chip>
            <Chip :position="position" text="99+"><Avatar /></Chip>
            <Chip :position="position" inset><Avatar /></Chip>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>text and show: does zero count, and does empty leave a dot?</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" label="Less" @click="count--" />
        <Button size="sm" variant="outline" label="More" @click="count++" />
        <Button size="sm" variant="outline" :label="show ? 'Hide' : 'Show'" @click="show = !show" />
      </div>
      <div class="flex flex-wrap items-center gap-8">
        <Chip :text="count" :show="show"><Button variant="outline" label="Messages" /></Chip>
        <Chip text="" :show="show"><Button variant="outline" label="Messages" /></Chip>
      </div>
    </section>

    <section>
      <h2>content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>in a column: the dot stays on the corner</h3>
          <div class="flex w-48 flex-col gap-3 border border-dashed p-3">
            <Chip color="success"><Avatar text="al" /></Chip>
            <span class="text-sm">Ada Lovelace</span>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>in a taller row: the dot stays on the corner</h3>
          <div class="flex h-24 w-48 gap-3 border border-dashed p-3">
            <Chip color="success" position="bottom-right"><Avatar text="al" /></Chip>
            <span class="text-sm">Ada Lovelace</span>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>indicator slot</h3>
          <Chip color="success" size="3xl" position="bottom-right">
            <IconTile icon="fileText" />
            <template #indicator><Icon name="check" size="xs" /></template>
          </Chip>
        </div>
      </div>
    </section>
  </main>
</template>
