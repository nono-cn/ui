<script setup lang="ts">
import { ref } from 'vue'
import {
  Avatar,
  AvatarGroup,
  Button,
  avatarSizes,
  avatarVariantNames,
  themeColors,
  type AvatarLoadingStatus,
} from '@nono/ui'

const portrait = (background: string, shirt: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="${background}"/><circle cx="100" cy="42" r="18" fill="#fef3c7"/><ellipse cx="100" cy="98" rx="34" ry="32" fill="${shirt}"/></svg>`,
  )}`

const ada = portrait('#0d9488', '#134e4a')
const grace = portrait('#e11d48', '#4c0519')
const broken = 'data:image/png;base64,broken'

const image = ref<string | undefined>(ada)
const statuses = ref<AvatarLoadingStatus[]>([])
const mounts = ref(0)
const pressed = ref(0)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Avatar</h1>

    <section>
      <h2>variant and color, as buttons: hover, press and focus them</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="variant in avatarVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Avatar
              v-for="color in themeColors"
              :key="color"
              as="button"
              text="al"
              :variant="variant"
              :color="color"
              :aria-label="`${variant} ${color}`"
            />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="size in avatarSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Avatar :size="size" :image="ada" />
            <Avatar :size="size" text="al" />
            <Avatar :size="size" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>image: does the fallback show only when it should?</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" label="Ada" @click="image = ada" />
        <Button size="sm" variant="outline" label="Grace" @click="image = grace" />
        <Button size="sm" variant="outline" label="Broken" @click="image = broken" />
        <Button size="sm" variant="outline" label="None" @click="image = undefined" />
      </div>
      <div class="flex items-center gap-4">
        <Avatar
          size="2xl"
          color="primary"
          text="al"
          :image="image"
          @loading-status-change="(status) => statuses.push(status)"
        />
        <p class="text-sm">loadingStatusChange: {{ statuses.join(', ') }}</p>
      </div>
    </section>

    <section>
      <h2>delay: one second before the fallback</h2>
      <Button size="sm" variant="outline" class="w-fit" label="Mount again" @click="mounts++" />
      <div :key="mounts" class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>image that loads: no fallback</h3>
          <Avatar :image="ada" text="al" :delay="1000" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>broken image</h3>
          <Avatar :image="broken" text="al" :delay="1000" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>no image</h3>
          <Avatar text="al" :delay="1000" />
        </div>
      </div>
    </section>

    <section>
      <h2>as</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>button: pressed {{ pressed }} times</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Avatar as="button" text="al" aria-label="Ada Lovelace" @click="pressed++" />
            <Avatar as="button" :image="ada" aria-label="Ada Lovelace" @click="pressed++" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>disabled and aria-disabled button</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Avatar as="button" disabled text="al" aria-label="Ada Lovelace" />
            <Avatar as="button" aria-disabled="true" :image="ada" aria-label="Ada Lovelace" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>link, with and without href</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Avatar as="a" href="#ada" text="al" aria-label="Ada Lovelace" />
            <Avatar as="a" text="al" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>icon</h3>
          <Avatar icon="heart" color="error" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>default slot</h3>
          <Avatar color="info"><b>3</b></Avatar>
        </div>
        <div class="flex flex-col gap-2">
          <h3>long text: the circle clips it</h3>
          <Avatar text="Lovelace" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>in a line of text</h3>
          <p class="text-sm">Reviewed by <Avatar size="xs" text="al" /> Ada Lovelace</p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>does not shrink</h3>
          <div class="flex w-48 items-center gap-3 border border-dashed p-2">
            <Avatar :image="ada" />
            <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design</span>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>in a group: solid, success and lg</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>takes the variant, color and size of the group</h3>
          <AvatarGroup variant="solid" color="success" size="lg" aria-label="Reviewers">
            <Avatar text="al" />
            <Avatar :image="grace" text="gh" />
            <Avatar text="kj" />
          </AvatarGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>own variant, own color, own size (ignored)</h3>
          <AvatarGroup variant="solid" color="success" size="lg" aria-label="Reviewers">
            <Avatar text="al" variant="outline" />
            <Avatar text="gh" color="error" />
            <Avatar text="kj" size="xs" />
          </AvatarGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>buttons: the focus outline shows whole</h3>
          <AvatarGroup variant="solid" color="success" size="lg" aria-label="Reviewers">
            <Avatar as="button" text="al" aria-label="Ada Lovelace" />
            <Avatar as="button" text="gh" aria-label="Grace Hopper" />
            <Avatar as="button" text="kj" aria-label="Katherine Johnson" />
          </AvatarGroup>
        </div>
      </div>
    </section>
  </main>
</template>
