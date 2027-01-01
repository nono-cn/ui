<script setup lang="ts">
import { Button, Icon, Tooltip } from '@nono/ui'

const longText =
  'A tooltip is never wider than the room there is on the page, so a text as long as this one wraps into lines of a similar length instead of leaving a single word alone on the last one, which would be harder to read, whatever the width of the window it opens in.'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Tooltip</h1>

    <section>
      <h2>text</h2>
      <div class="flex">
        <Tooltip text="Add to library">
          <Button label="Hover or focus me" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>Long text</h2>
      <div class="flex">
        <Tooltip :text="longText">
          <Button label="Long text" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>Slot content</h2>
      <div class="flex">
        <Tooltip>
          <Button label="Own content" variant="outline" />
          <template #content><Icon name="check" /> Saved <strong>just now</strong></template>
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>ui.content</h2>
      <div class="flex">
        <Tooltip text="Styled" :ui="{ content: () => ({ class: 'bg-muted' }) }">
          <Button label="Styled" variant="outline" />
        </Tooltip>
      </div>
    </section>
  </main>
</template>
