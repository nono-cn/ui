<script setup lang="ts">
import { Badge, badgeSizes, badgeVariantNames, Button, themeColors } from '@nono/ui'
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Badge</h1>

    <section>
      <h2>label</h2>
      <p>
        A badge sits in a line of text <Badge label="New" /> next to the words, with an icon
        <Badge icon="check" label="Done" /> or without.
      </p>
    </section>

    <section>
      <h2>label: a number</h2>
      <div class="flex items-center gap-3">
        <Badge :label="count" color="error" />
        <Button label="Add one" size="sm" variant="outline" @click="count++" />
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <div v-for="variant in badgeVariantNames" :key="variant" class="flex flex-wrap gap-3">
        <Badge
          v-for="color in themeColors"
          :key="color"
          :variant="variant"
          :color="color"
          :label="`${variant} ${color}`"
        />
      </div>
    </section>

    <section>
      <h2>color: a token of your own, and one that does not exist</h2>
      <div class="flex gap-3 [--brand:oklch(0.6_0.2_320)]">
        <Badge color="brand" label="brand" />
        <Badge color="brand" variant="soft" label="brand soft" />
        <Badge color="missing" label="missing" />
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Badge
          v-for="size in badgeSizes"
          :key="size"
          :size="size"
          :label="size"
          icon="heart"
          trailing-icon="chevronDown"
        />
      </div>
    </section>

    <section>
      <h2>Only an icon: as tall as one with a label</h2>
      <div v-for="size in badgeSizes" :key="size" class="flex items-start gap-3">
        <Badge :size="size" icon="heart" />
        <Badge :size="size" :label="size" />
      </div>
    </section>

    <section>
      <h2>icon and trailingIcon</h2>
      <div class="flex gap-3">
        <Badge icon="check" label="icon" color="success" variant="soft" />
        <Badge trailing-icon="chevronDown" label="trailingIcon" variant="outline" />
      </div>
    </section>

    <section>
      <h2>Slot default</h2>
      <div class="flex">
        <Badge label="Not shown">Own <em>content</em></Badge>
      </div>
    </section>

    <section>
      <h2>Slots leading and trailing</h2>
      <div class="flex gap-3">
        <Badge label="Online">
          <template #leading><span v-if="false" /></template>
        </Badge>

        <Badge label="Online" variant="outline" color="success">
          <template #leading><span class="size-2 rounded-full bg-success" /></template>
        </Badge>
        <Badge label="Messages" variant="subtle">
          <template #trailing>{{ count }}</template>
        </Badge>
      </div>
    </section>

    <section>
      <h2>Narrow places: a long text, and a badge with a fixed width</h2>
      <div class="flex w-48 flex-col gap-3 rounded-md border p-2">
        <Badge label="A label longer than the box it is in" icon="info" />
        <Badge class="w-24" label="A long label" icon="info" trailing-icon="chevronDown" />
      </div>
    </section>

    <section>
      <h2>ui</h2>
      <div class="flex gap-3">
        <Badge label="ui.root" :ui="{ root: () => ({ class: 'rounded-full px-3' }) }" />
        <Badge
          label="ui.icon"
          icon="heart"
          variant="outline"
          :ui="{ icon: () => ({ class: 'text-error' }) }"
        />
        <Badge
          label="ui.label"
          variant="soft"
          :ui="{ label: () => ({ class: 'uppercase tracking-wide' }) }"
        />
      </div>
    </section>

    <section>
      <h2>Attrs: they reach the root</h2>
      <div class="flex">
        <Badge id="badge" title="A title of its own" label="Hover me" class="shadow-md" />
      </div>
    </section>
  </main>
</template>
