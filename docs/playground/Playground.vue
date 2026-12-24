<script setup lang="ts">
import { ref } from 'vue'
import { Avatar, Badge, Button, Icon, Item, itemSizes, itemVariantNames } from '@nono/ui'

const showSlots = ref(true)

const label = 'Quarterly report'
const description = 'Updated two hours ago by the finance team.'
const longText =
  'Updated two hours ago by the finance team, with the numbers of the second table corrected and a new summary for the board, so please read it before the meeting.'
const longWord = 'https://example.com/reports/2026/december/a-very-long-address-without-any-spaces'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Item</h1>

    <section>
      <h2>List</h2>
      <ul class="flex max-w-md flex-col gap-1 rounded-lg border border-border p-2">
        <Item as="li" variant="plain" label="Ada Lovelace" description="ada@example.com">
          <template #media><Avatar text="AL" /></template>
          <template #actions><Badge label="Owner" size="sm" /></template>
        </Item>
        <Item as="li" variant="plain" label="Grace Hopper" description="grace@example.com">
          <template #media><Avatar text="GH" /></template>
          <template #actions>
            <Button label="Remove" size="sm" variant="outline" color="neutral" />
          </template>
        </Item>
      </ul>
    </section>

    <section>
      <h2>variant</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="variant in itemVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}: row, link and disabled button</h3>
          <Item :variant="variant" icon="fileText" :label="label" :description="description" />
          <Item
            as="a"
            href="#"
            :variant="variant"
            icon="fileText"
            :label="label"
            :description="description"
          />
          <Item
            as="button"
            type="button"
            disabled
            :variant="variant"
            icon="fileText"
            :label="label"
            :description="description"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="size in itemSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <Item :size="size" icon="fileText" :label="label" :description="description">
            <template #actions><Button label="Share" size="sm" /></template>
          </Item>
        </div>
      </div>
    </section>

    <section>
      <h2>Content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>Only a label: media centered</h3>
          <Item icon="fileText" :label="label" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Long description: two lines, media on top</h3>
          <Item icon="fileText" :label="label" :description="longText" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Long word: wraps, the actions keep their size</h3>
          <Item icon="fileText" :label="longWord" :description="longWord">
            <template #actions><Button label="Share" size="sm" /></template>
          </Item>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Default slot: under the description</h3>
          <Item icon="fileText" :label="label" :description="description">
            <Badge label="In review" size="sm" class="mt-1 w-fit" />
          </Item>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Slots added and removed after mounting: do they follow?</h3>
          <Button
            size="sm"
            variant="outline"
            class="w-fit"
            :label="showSlots ? 'Remove the slots' : 'Add the slots'"
            @click="showSlots = !showSlots"
          />
          <Item icon="fileText" :label="label">
            <template v-if="showSlots" #media><Avatar text="AL" /></template>
            <template v-if="showSlots" #description>{{ description }}</template>
            <template v-if="showSlots" #actions><Button label="Share" size="sm" /></template>
          </Item>
        </div>
        <div class="flex flex-col gap-2">
          <h3>ui.media, ui.icon and ui.description</h3>
          <Item
            icon="fileText"
            :label="label"
            :description="longText"
            :ui="{
              media: () => ({ class: 'rounded-full' }),
              icon: () => ({ class: 'size-3' }),
              description: () => ({ class: 'line-clamp-1' }),
            }"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>as</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>button: pressable, text at the start</h3>
          <Item as="button" type="button" icon="lock" label="Security" :description="longText">
            <template #actions>
              <Icon name="chevronRight" size="sm" class="text-muted-foreground" />
            </template>
          </Item>
        </div>
        <div class="flex flex-col gap-2">
          <h3>a without href: not pressable</h3>
          <Item as="a" icon="lock" label="Security" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>aria-disabled button and a: faded, focusable</h3>
          <Item as="button" type="button" aria-disabled="true" icon="lock" label="Security" />
          <Item as="a" href="#" aria-disabled="true" icon="lock" label="Security" />
        </div>
      </div>
    </section>
  </main>
</template>
