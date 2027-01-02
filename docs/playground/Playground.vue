<script setup lang="ts">
import {
  Announcement,
  announcementSizes,
  announcementVariantNames,
  Icon,
  Status,
  themeColors,
} from '@nono/ui'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:items-start [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Announcement</h1>

    <section>
      <h2>label, badge and icon</h2>
      <Announcement label="Dark mode is here" />
      <Announcement badge="Release" label="Dark mode is here" />
      <Announcement badge="Release" icon="heart" label="Dark mode is here" />
      <Announcement icon="heart" label="Dark mode is here" />
      <Announcement badge="Release" />
    </section>

    <section>
      <h2>variant</h2>
      <Announcement
        v-for="variant in announcementVariantNames"
        :key="variant"
        :variant="variant"
        :badge="variant"
        icon="heart"
        label="Dark mode is here"
      />
    </section>

    <section>
      <h2>color</h2>
      <Announcement
        v-for="color in themeColors"
        :key="color"
        :color="color"
        :badge="color"
        label="Dark mode is here"
      />
    </section>

    <section>
      <h2>size, with a badge and without it</h2>
      <div v-for="size in announcementSizes" :key="size" class="flex items-center gap-4">
        <Announcement :size="size" :badge="size" icon="heart" label="Dark mode is here" />
        <Announcement :size="size" label="Dark mode is here" />
      </div>
    </section>

    <section>
      <h2>as: a link, a button and their disabled looks</h2>
      <Announcement as="a" href="#release" badge="Link" label="Read the release notes" />
      <Announcement as="button" type="button" badge="Button" label="Show what is new" />
      <Announcement as="button" type="button" disabled badge="Disabled" label="Show what is new" />
      <Announcement
        as="a"
        href="#release"
        aria-disabled="true"
        badge="Disabled"
        label="Read the release notes"
      />
    </section>

    <section>
      <h2>Slots</h2>
      <Announcement badge="Release">
        <template #label>Dark mode is <em>here</em></template>
      </Announcement>
      <Announcement label="Dark mode is here">
        <template #badge><Icon name="heart" size="xs" /> Release</template>
      </Announcement>
      <Announcement label="All systems are up" color="success" variant="soft">
        <template #badge><Status color="success" pulse /> Live</template>
      </Announcement>
    </section>

    <section>
      <h2>Slots that show nothing</h2>
      <Announcement label="Dark mode is here">
        <template #badge><span v-if="false" /></template>
      </Announcement>
      <Announcement badge="Release">
        <template #label><span v-if="false" /></template>
      </Announcement>
    </section>

    <section>
      <h2>A long label and a long badge, in 12rem</h2>
      <div class="w-48 rounded-md border p-2">
        <Announcement badge="New" label="A label longer than the box it is in" />
      </div>
      <div class="w-48 rounded-md border p-2">
        <Announcement badge="A badge longer than the box it is in" label="Dark mode" />
      </div>
    </section>

    <section>
      <h2>In a line of text</h2>
      <p>Before <Announcement badge="New" label="Dark mode is here" /> after</p>
    </section>

    <section>
      <h2>ui and attrs</h2>
      <Announcement
        badge="Release"
        icon="heart"
        label="Dark mode is here"
        :ui="{
          badge: () => ({ class: 'rounded-md' }),
          icon: () => ({ class: 'size-4' }),
          label: () => ({ class: 'font-normal' }),
        }"
      />
      <Announcement badge="Release" label="Dark mode is here" title="A title" class="px-6" />
    </section>
  </main>
</template>
