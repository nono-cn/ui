<script setup lang="ts">
import { ref } from 'vue'
import {
  Badge,
  badgeSizes,
  badgeVariantNames,
  themeColors,
  type BadgeSize,
  type BadgeVariant,
} from '@nono/ui'

const label = ref('Badge')
const variant = ref<BadgeVariant>('solid')
const color = ref('primary')
const size = ref<BadgeSize>('md')
const icon = ref(true)
const trailingIcon = ref(false)

const toggles = { icon, trailingIcon }
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Badge</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          label
          <input v-model="label" class="rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          variant
          <select v-model="variant" class="rounded border bg-background px-2 py-1">
            <option v-for="option in badgeVariantNames" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          color
          <select v-model="color" class="rounded border bg-background px-2 py-1">
            <option v-for="option in themeColors" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="option in badgeSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label v-for="(toggle, name) in toggles" :key="name" class="flex items-center gap-2">
          <input v-model="toggle.value" type="checkbox" /> {{ name }}
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Badge
          :label="label"
          :variant="variant"
          :color="color"
          :size="size"
          :icon="icon ? 'heart' : undefined"
          :trailing-icon="trailingIcon ? 'chevronDown' : undefined"
        />
      </div>
    </section>

    <section>
      <h2>variants and colors</h2>
      <section v-for="option in badgeVariantNames" :key="option">
        <h3>{{ option }}</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Badge
            v-for="name in themeColors"
            :key="name"
            :variant="option"
            :color="name"
            :label="name"
          />
        </div>
      </section>
    </section>

    <section>
      <h2>sizes</h2>
      <section>
        <h3>label</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Badge v-for="option in badgeSizes" :key="option" :size="option" :label="option" />
        </div>
      </section>
      <section>
        <h3>label and icons</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Badge
            v-for="option in badgeSizes"
            :key="option"
            :size="option"
            :label="option"
            icon="heart"
            trailing-icon="chevronDown"
          />
        </div>
      </section>
      <section>
        <h3>an icon alone, as tall as with a label</h3>
        <div class="flex flex-wrap items-center gap-3">
          <template v-for="option in badgeSizes" :key="option">
            <Badge :size="option" icon="check" />
            <Badge :size="option" :label="option" />
          </template>
        </div>
      </section>
    </section>

    <section>
      <h2>in a line of text</h2>
      <p class="text-sm">
        Version 2.4 <Badge label="New" size="xs" variant="soft" color="success" /> is ready to
        install.
      </p>
    </section>

    <section>
      <h2>slots</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Badge>Default <strong>slot</strong></Badge>
        <Badge label="Leading" variant="outline">
          <template #leading>
            <span class="size-2 rounded-full bg-success" />
          </template>
        </Badge>
        <Badge label="Trailing" variant="soft">
          <template #trailing>
            <span class="size-2 rounded-full bg-error" />
          </template>
        </Badge>
      </div>
    </section>
  </main>
</template>
