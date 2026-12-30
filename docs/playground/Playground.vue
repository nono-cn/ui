<script setup lang="ts">
import { ref } from 'vue'
import {
  Announcement,
  announcementSizes,
  announcementVariantNames,
  Avatar,
  Status,
  Icon,
  themeColors,
  Button,
  type AnnouncementSize,
  type AnnouncementVariant,
  type IconName,
} from '@nono/ui'
import AvatarGroup from '@/components/AvatarGroup/AvatarGroup.vue'

const icons: (IconName | '')[] = ['', 'star', 'info', 'success', 'warning', 'error']
const elements = ['div', 'a', 'button']

const label = ref('v2.1.0 adds dark mode')
const badge = ref('Release')
const icon = ref<IconName | ''>('')
const variant = ref<AnnouncementVariant>('solid')
const color = ref('primary')
const size = ref<AnnouncementSize>('md')
const as = ref('div')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:items-start [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Announcement</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_input]:rounded [&_input]:border [&_input]:bg-background [&_input]:px-2 [&_input]:py-1 [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>label <input v-model="label" /></label>
        <label>badge <input v-model="badge" /></label>
        <label>
          icon
          <select v-model="icon">
            <option v-for="name in icons" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          variant
          <select v-model="variant">
            <option v-for="name in announcementVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          color
          <select v-model="color">
            <option v-for="name in themeColors" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          size
          <select v-model="size">
            <option v-for="name in announcementSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          as
          <select v-model="as">
            <option v-for="name in elements" :key="name">{{ name }}</option>
          </select>
        </label>
      </div>
      <div class="flex w-full justify-center rounded-lg border border-dashed p-10">
        <Announcement
          :label="label"
          :badge="badge"
          :icon="icon || undefined"
          :variant="variant"
          :color="color"
          :size="size"
          :as="as === 'div' ? undefined : as"
          :href="as === 'a' ? '#release' : undefined"
        />
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <div v-for="name in announcementVariantNames" :key="name" class="flex flex-wrap gap-3">
        <h3 class="w-full">{{ name }}</h3>
        <Announcement
          v-for="token in themeColors"
          :key="token"
          :badge="token"
          label="News"
          icon="star"
          :variant="name"
          :color="token"
        />
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div v-for="name in announcementSizes" :key="name" class="flex flex-wrap items-center gap-3">
        <h3 class="w-8">{{ name }}</h3>
        <Announcement badge="Release" icon="star" label="v2.1.0 adds dark mode" :size="name">
          <template #trailing>3 days</template>
        </Announcement>
        <Announcement icon="star" label="Only an icon" :size="name" />
        <Announcement label="No badge" :size="name" />
      </div>
    </section>

    <section>
      <h2>badge</h2>
      <h3>text, icon and text, only an icon, none</h3>
      <Announcement badge="Release" label="v2.1.0 adds dark mode" />
      <Announcement badge="Release" icon="star" label="v2.1.0 adds dark mode" />
      <Announcement icon="star" label="v2.1.0 adds dark mode" />
      <Announcement label="v2.1.0 adds dark mode" />
    </section>

    <section>
      <h2>as</h2>
      <h3>a link, a button, a disabled button</h3>
      <Announcement as="a" href="#logs" badge="Deployed" color="success" label="See the logs">
        <template #trailing><Icon name="chevronRight" size="sm" /></template>
      </Announcement>
      <Announcement as="button" type="button" badge="New" label="Take the tour" />
      <Announcement as="button" type="button" disabled badge="New" label="Take the tour" />
    </section>

    <section>
      <h2>slots</h2>
      <h3>leading, in place of the badge</h3>
      <Announcement label="Ada joined the team">
        <template #leading><Avatar text="AL" size="xs" /></template>
      </Announcement>
      <h3>default, in place of the label</h3>
      <Announcement badge="Beta">Try the <b>new editor</b></Announcement>
      <h3>trailing</h3>
      <Announcement badge="Trial" color="warning" variant="soft" label="Your trial ends soon">
        <template #trailing><span class="text-muted-foreground">3 days</span></template>
      </Announcement>
    </section>

    <section>
      <h2>a label that does not fit</h2>
      <div class="w-72 border border-dashed p-2">
        <Announcement
          badge="Maintenance"
          color="info"
          size="md"
          label="The dashboard will be read-only on Sunday from 02:00 to 04:00"
        >
          <template #trailing> <Button size="xs">a</Button> </template>
          <template #leading> <Status color="error" pulse></Status></template>
        </Announcement>
      </div>
    </section>
  </main>
</template>
