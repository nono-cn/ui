<script setup lang="ts">
import {
  Button,
  ButtonGroup,
  buttonGroupOrientations,
  buttonGroupSizes,
  buttonVariantNames,
} from '@nono/ui'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">ButtonGroup</h1>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="size in buttonGroupSizes" :key="size" class="flex flex-col gap-4">
          <h3>{{ size }}</h3>
          <div>
            <ButtonGroup :size="size" aria-label="Edit">
              <Button label="Copy" variant="outline" />
              <Button label="Paste" variant="outline" />
              <Button icon="trash2" variant="outline" aria-label="Delete" />
            </ButtonGroup>
          </div>
        </div>
      </div>
    </section>

    <section v-for="orientation in buttonGroupOrientations" :key="orientation">
      <h2>orientation {{ orientation }}</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in buttonVariantNames" :key="variant" class="flex flex-col gap-4">
          <h3>{{ variant }}</h3>
          <div>
            <ButtonGroup :orientation="orientation" aria-label="Edit">
              <Button label="Copy" :variant="variant" />
              <Button label="Cut" :variant="variant" />
              <Button label="Paste" :variant="variant" />
            </ButtonGroup>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size over the button's own, and only buttons in the slot</h2>
      <div>
        <ButtonGroup size="lg" aria-label="Edit">
          <Button label="Copy" size="xs" variant="outline" />
          <Button label="Paste" size="xs" variant="outline" />
          <span>Not a button</span>
        </ButtonGroup>
      </div>
    </section>
  </main>
</template>
