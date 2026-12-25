<script setup lang="ts">
import {
  Badge,
  Icon,
  Kbd,
  badgeSizes,
  badgeVariantNames,
  kbdSizes,
  kbdVariantNames,
  themeColors,
} from '@nono/ui'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Badge</h1>

    <section>
      <h2>variant × color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in badgeVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <div class="flex flex-wrap gap-2">
            <Badge
              v-for="color in themeColors"
              :key="color"
              :label="color"
              :variant="variant"
              :color="color"
            />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="size in badgeSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Badge :label="size" :size="size" />
            <Badge
              label="New"
              :size="size"
              variant="outline"
              icon="heart"
              trailing-icon="chevronDown"
            />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>icons and slots</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>icon</h3>
          <Badge label="Favorite" icon="heart" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>trailingIcon</h3>
          <Badge label="Menu" trailing-icon="chevronDown" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>leading and trailing slots</h3>
          <Badge label="Files">
            <template #leading><Icon name="fileText" /></template>
            <template #trailing><span class="text-xs">3</span></template>
          </Badge>
        </div>
        <div class="flex flex-col gap-2">
          <h3>default slot</h3>
          <Badge icon="heart">Saved items</Badge>
        </div>
        <div class="flex flex-col gap-2">
          <h3>no label, no icons</h3>
          <Badge />
        </div>
      </div>
    </section>

    <h1 class="text-2xl font-semibold">Kbd</h1>

    <section>
      <h2>variant × color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in kbdVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <div class="flex flex-wrap gap-2">
            <Kbd
              v-for="color in themeColors"
              :key="color"
              shortcut="k"
              :variant="variant"
              :color="color"
            />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="size in kbdSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Kbd shortcut="k" :size="size" />
            <Kbd shortcut="insert" :size="size" />
            <Kbd :size="size" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>shortcut</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>mod+k</h3>
          <Kbd shortcut="mod+k" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>mod+shift+p</h3>
          <Kbd shortcut="mod+shift+p" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>in a sentence</h3>
          <p class="text-sm">Press <Kbd shortcut="k" /> to search</p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>default slot receives text</h3>
          <Kbd shortcut="mod+s">
            <template #default="{ text }">{{ text }}!</template>
          </Kbd>
        </div>
        <div class="flex flex-col gap-2">
          <h3>several nodes</h3>
          <Kbd><span>G</span><span>I</span></Kbd>
        </div>
        <div class="flex flex-col gap-2">
          <h3>empty</h3>
          <Kbd />
        </div>
      </div>
    </section>
  </main>
</template>
