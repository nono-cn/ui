<script setup lang="ts">
import {
  Icon,
  Separator,
  separatorOrientations,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  themeColors,
} from '@nono/ui'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Separator</h1>

    <section>
      <h2>label</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h3>none: only the line</h3>
          <Separator />
        </div>
        <div class="flex flex-col gap-4">
          <h3>with label</h3>
          <Separator label="or" />
        </div>
      </div>
    </section>

    <section>
      <h2>orientation and position</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div
          v-for="orientation in separatorOrientations"
          :key="orientation"
          class="flex flex-col gap-4"
        >
          <h3>{{ orientation }}: {{ separatorPositions.join(', ') }}</h3>
          <div
            class="flex h-40 justify-around"
            :class="{ 'flex-col': orientation === 'horizontal' }"
          >
            <Separator
              v-for="position in separatorPositions"
              :key="position"
              :orientation="orientation"
              :position="position"
              :label="position"
            />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>decorative</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h3>true, by default: screen readers skip the line</h3>
          <Separator label="or" />
        </div>
        <div class="flex flex-col gap-4">
          <h3>false: announced as a separator named by its label</h3>
          <Separator label="or" :decorative="false" />
        </div>
      </div>
    </section>

    <section>
      <h2>type and size</h2>
      <div class="grid items-start gap-8 md:grid-cols-3">
        <div v-for="type in separatorTypes" :key="type" class="flex flex-col gap-6">
          <h3>{{ type }}</h3>
          <Separator
            v-for="size in separatorSizes"
            :key="size"
            :type="type"
            :size="size"
            :label="size"
          />
          <div class="flex h-24 justify-around">
            <Separator
              v-for="size in separatorSizes"
              :key="size"
              orientation="vertical"
              :type="type"
              :size="size"
              :label="size"
            />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-4">
          <h3>none: the border color</h3>
          <Separator />
        </div>
        <div v-for="color in themeColors" :key="color" class="flex flex-col gap-4">
          <h3>{{ color }}</h3>
          <Separator :color="color" />
        </div>
      </div>
    </section>

    <section>
      <h2>content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h3>between items in a row</h3>
          <div class="flex gap-3 text-sm">
            <span>Privacy</span>
            <Separator orientation="vertical" size="xs" />
            <span>Terms</span>
            <Separator orientation="vertical" size="xs" />
            <span>Cookies</span>
          </div>
        </div>
        <div class="flex flex-col gap-4">
          <h3>default slot</h3>
          <Separator><Icon name="search" size="xs" /></Separator>
        </div>
      </div>
    </section>
  </main>
</template>
