<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Link,
  Tooltip,
  tooltipAligns,
  tooltipDefaults,
  tooltipSides,
  tooltipTypes,
  type TooltipAlign,
  type TooltipSide,
  type TooltipType,
} from '@nono/ui'

const text = ref('Add to library')
const shortcut = ref('mod+s')
const type = ref<TooltipType | ''>('')
const side = ref<TooltipSide>(tooltipDefaults.side)
const align = ref<TooltipAlign>(tooltipDefaults.align)
const arrow = ref(true)
const disabled = ref(false)
const toggleable = ref(false)
const closeOnPress = ref(true)
const isOpen = ref(false)
const isCopied = ref(false)
const tooltip = ref<InstanceType<typeof Tooltip>>()
const lastChange = ref('none')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Tooltip</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_input:not([type])]:rounded [&_input:not([type])]:border [&_input:not([type])]:bg-background [&_input:not([type])]:px-2 [&_input:not([type])]:py-1 [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>text <input v-model="text" /></label>
        <label>shortcut <input v-model="shortcut" /></label>
        <label>
          type
          <select v-model="type">
            <option value="">not given</option>
            <option v-for="name in tooltipTypes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          side
          <select v-model="side">
            <option v-for="name in tooltipSides" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          align
          <select v-model="align">
            <option v-for="name in tooltipAligns" :key="name">{{ name }}</option>
          </select>
        </label>
        <label><input v-model="arrow" type="checkbox" /> arrow</label>
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="toggleable" type="checkbox" /> toggleable</label>
        <label><input v-model="closeOnPress" type="checkbox" /> closeOnPress</label>
      </div>
      <div class="flex items-center justify-center rounded-lg border border-dashed p-16">
        <Tooltip
          ref="tooltip"
          v-model:open="isOpen"
          :text="text"
          :shortcut="shortcut"
          :type="type || undefined"
          :side="side"
          :align="align"
          :arrow="arrow"
          :disabled="disabled"
          :toggleable="toggleable"
          :close-on-press="closeOnPress"
          @open-change="(open, { reason }) => (lastChange = `${open}, ${reason}`)"
        >
          <Button label="Hover or focus me" variant="outline" />
        </Tooltip>
      </div>
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <Button label="setOpen(true)" size="sm" variant="outline" @click="tooltip?.setOpen(true)" />
        <Button label="focus()" size="sm" variant="outline" @click="tooltip?.focus()" />
        <span>open: {{ isOpen }}</span>
        <span>openChange: {{ lastChange }}</span>
      </div>
    </section>

    <section>
      <h2>side and arrow</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Tooltip v-for="name in tooltipSides" :key="name" text="Add to library" :side="name" arrow>
          <Button :label="name" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>align</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Tooltip v-for="name in tooltipAligns" :key="name" text="Library" :align="name" arrow>
          <Button :label="`Aligned to the ${name}`" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>sideOffset, alignOffset, delay and closeDelay</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Tooltip text="Far from it" :side-offset="24">
          <Button label="sideOffset 24" variant="outline" />
        </Tooltip>
        <Tooltip text="Shifted" align="start" :align-offset="24">
          <Button label="alignOffset 24" variant="outline" />
        </Tooltip>
        <Tooltip text="At once" :delay="0">
          <Button label="delay 0" variant="outline" />
        </Tooltip>
        <Tooltip text="Stays for a second" :close-delay="1000">
          <Button label="closeDelay 1000" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>Icon buttons named by their tooltip: after the first one, the next open at once</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Tooltip text="Save" shortcut="mod+s">
          <Button icon="save" variant="outline" />
        </Tooltip>
        <Tooltip text="Search" shortcut="mod+k">
          <Button icon="search" variant="outline" />
        </Tooltip>
        <Tooltip text="Upload">
          <Button icon="upload" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>Triggers</h2>
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <Tooltip text="Opens the settings">
          <Link href="#settings" label="Link" />
        </Tooltip>
        <Tooltip text="Files in the trash still use storage" toggleable>
          <Button icon="info" aria-label="About storage, toggleable" variant="plain" />
        </Tooltip>
        <Tooltip text="Add a title to publish">
          <Button label="Disabled, focusable" disabled focusable-when-disabled />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>Long text</h2>
      <div class="flex">
        <Tooltip
          text="A tooltip is never wider than the room there is on the page, so a text as long as this one wraps into lines of a similar length instead of leaving a single word alone on the last one, which would be harder to read, whatever the width of the window it opens in."
          arrow
        >
          <Button label="Long text" variant="outline" />
        </Tooltip>
      </div>
    </section>

    <section>
      <h2>Slots</h2>
      <div class="grid items-start gap-8 md:grid-cols-3">
        <div class="flex flex-col items-start gap-2">
          <h3>default: receives open</h3>
          <Tooltip text="Add to library">
            <template #default="{ open }">
              <Button :label="open ? 'Open' : 'Closed'" variant="outline" />
            </template>
          </Tooltip>
        </div>
        <div class="flex flex-col items-start gap-2">
          <h3>content, with closeOnPress false</h3>
          <Tooltip
            :close-on-press="false"
            @open-change-complete="(open) => !open && (isCopied = false)"
          >
            <Button label="Copy" variant="outline" @click="isCopied = true" />
            <template #content>
              <strong>{{ isCopied ? 'Copied' : 'Copy to the clipboard' }}</strong>
            </template>
          </Tooltip>
        </div>
        <div class="flex flex-col items-start gap-2">
          <h3>shortcut: receives text</h3>
          <Tooltip text="Save" shortcut="mod+s">
            <Button label="Save" variant="outline" />
            <template #shortcut="{ text: keys }">
              <span class="text-muted-foreground">({{ keys }})</span>
            </template>
          </Tooltip>
        </div>
      </div>
    </section>

    <section>
      <h2>ui</h2>
      <div class="flex">
        <Tooltip
          text="Styled"
          shortcut="mod+s"
          arrow
          :ui="{
            content: () => ({ class: 'bg-muted' }),
            shortcut: () => ({ class: 'rounded-full' }),
            arrow: () => ({ class: 'bg-muted' }),
          }"
        >
          <Button label="Styled" variant="outline" />
        </Tooltip>
      </div>
    </section>
  </main>
</template>
