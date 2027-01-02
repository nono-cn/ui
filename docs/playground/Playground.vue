<script setup lang="ts">
import { ref } from 'vue'
import { Button, Icon, Tooltip, tooltipAligns, tooltipSides } from '@nono/ui'

const longText =
  'A tooltip is never wider than the room there is on the page, so a text as long as this one wraps into lines of a similar length instead of leaving a single word alone on the last one, which would be harder to read, whatever the width of the window it opens in.'

const open = ref(false)
const container = ref<HTMLElement | null>(null)
const tooltip = ref<InstanceType<typeof Tooltip>>()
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
      <h2>shortcut</h2>
      <div class="flex gap-3">
        <Tooltip text="Save" shortcut="mod+s">
          <Button icon="check" variant="outline" />
        </Tooltip>
        <Tooltip text="Share with your team" shortcut="mod+shift+e">
          <Button label="Share" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>open: {{ open }}</h2>
      <div class="flex items-center gap-3">
        <Tooltip v-model:open="open" text="Opened with v-model:open">
          <Button label="Trigger" variant="outline" />
        </Tooltip>
        <Button label="Open it from here" variant="plain" @click="open = true" />
      </div>
    </section>

    <section>
      <h2>defaultOpen</h2>
      <div class="flex">
        <Tooltip default-open text="Open from the start">
          <Button label="Trigger" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>delay and closeDelay</h2>
      <div class="flex gap-3">
        <Tooltip text="Opens at once" :delay="0">
          <Button label="delay 0" variant="outline" />
        </Tooltip>
        <Tooltip text="Stays for a second" :close-delay="1000">
          <Button label="closeDelay 1000" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>disabled</h2>
      <div class="flex">
        <Tooltip disabled text="Never shown">
          <Button label="No tooltip" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>toggleable and closeOnPress</h2>
      <div class="flex gap-3">
        <Tooltip toggleable text="A press opens and closes it">
          <Button label="toggleable" variant="outline" />
        </Tooltip>
        <Tooltip :close-on-press="false" text="A press leaves it open">
          <Button label="closeOnPress false" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>type</h2>
      <div class="flex gap-3">
        <Tooltip text="Names the button, which has only an icon">
          <Button icon="check" variant="outline" />
        </Tooltip>
        <Tooltip text="Describes the button, which has a text">
          <Button label="Without type" variant="outline" />
        </Tooltip>
        <Tooltip type="label" text="Names the button, in place of its text">
          <Button label="type label" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>side</h2>
      <div class="flex justify-center gap-3">
        <Tooltip v-for="side in tooltipSides" :key="side" :side="side" text="Tooltip">
          <Button :label="side" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>align</h2>
      <div class="flex justify-center gap-3">
        <Tooltip v-for="align in tooltipAligns" :key="align" :align="align" text="Tooltip">
          <Button :label="`${align} of a wide button`" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>sideOffset, alignOffset and collisionPadding</h2>
      <div class="flex gap-3">
        <Tooltip :side-offset="24" text="Far from it">
          <Button label="sideOffset 24" variant="outline" />
        </Tooltip>
        <Tooltip align="start" :align-offset="24" text="Shifted">
          <Button label="alignOffset 24" variant="outline" />
        </Tooltip>
        <Tooltip :collision-padding="100" :text="longText">
          <Button label="collisionPadding 100" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>arrow</h2>
      <div class="flex justify-center gap-3">
        <Tooltip v-for="side in tooltipSides" :key="side" :side="side" arrow text="Tooltip">
          <Button :label="`arrow ${side}`" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>arrowPadding</h2>
      <div class="flex gap-3">
        <Tooltip align="start" arrow text="The arrow points at the middle of the button">
          <Button icon="info" aria-label="Without arrowPadding" variant="outline" />
        </Tooltip>
        <Tooltip
          align="start"
          arrow
          :arrow-padding="40"
          text="The arrow stays 40 px from the corner"
        >
          <Button icon="info" aria-label="arrowPadding 40" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>anchor</h2>
      <div id="anchor" class="flex w-96 items-center justify-between rounded-md border p-2">
        The tooltip opens from this box
        <Tooltip anchor="#anchor" side="bottom" align="start" text="Lined up with the box">
          <Button icon="info" aria-label="About the box" variant="plain" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>container</h2>
      <div class="flex">
        <Tooltip :container="container" text="Rendered in the div under the button">
          <Button label="See it in the inspector" variant="outline" />
        </Tooltip>
      </div>
      <div ref="container" />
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
      <h2>Slot shortcut</h2>
      <div class="flex">
        <Tooltip text="Save" shortcut="mod+s">
          <Button label="Own shortcut" variant="outline" />
          <template #shortcut="{ state }">
            <span class="text-muted-foreground">({{ state.text }})</span>
          </template>
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>Expose: use the keyboard, a press outside already closes it</h2>
      <div class="flex gap-3">
        <Tooltip ref="tooltip" text="Opened from code">
          <Button label="Trigger" variant="outline" />
        </Tooltip>
        <Button label="setOpen(true)" variant="plain" @click="tooltip?.setOpen(true)" />
        <Button label="close()" variant="plain" @click="tooltip?.close()" />
        <Button label="toggle()" variant="plain" @click="tooltip?.toggle()" />
        <Button label="focus()" variant="plain" @click="tooltip?.focus()" />
      </div>
    </section>

    <section>
      <h2>ui.content</h2>
      <div class="flex">
        <Tooltip text="Styled" :ui="{ content: () => ({ class: 'bg-error' }) }">
          <Button label="Styled" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>ui.shortcut</h2>
      <div class="flex">
        <Tooltip
          text="Styled"
          shortcut="mod+s"
          :ui="{ shortcut: () => ({ class: 'rounded-full bg-success text-primary-foreground' }) }"
        >
          <Button label="Styled shortcut" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>ui.arrow</h2>
      <div class="flex">
        <Tooltip text="Styled" arrow :ui="{ arrow: () => ({ class: 'bg-muted' }) }">
          <Button label="Styled arrow" variant="outline" />
        </Tooltip>
      </div>
    </section>
  </main>
</template>
