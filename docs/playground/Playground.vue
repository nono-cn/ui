<script setup lang="ts">
import { ref } from 'vue'
import {
  Avatar,
  AvatarGroup,
  Button,
  avatarGroupSizes,
  avatarVariantNames,
  themeColors,
} from '@nono/ui'

const portrait = (background: string, shirt: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="${background}"/><circle cx="50" cy="42" r="18" fill="#fef3c7"/><ellipse cx="50" cy="98" rx="34" ry="32" fill="${shirt}"/></svg>`,
  )}`

const ada = portrait('#0d9488', '#134e4a')
const grace = portrait('#e11d48', '#4c0519')
const people = ['al', 'gh', 'at', 'kj', 'lt']

const max = ref(2)
const members = ref(people.slice(0, 3))
const owner = ref(true)
const expanded = ref(false)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">AvatarGroup</h1>

    <section>
      <h2>variant and color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="variant in avatarVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <div class="flex flex-wrap items-center gap-4">
            <AvatarGroup
              v-for="color in themeColors"
              :key="color"
              :variant="variant"
              :color="color"
              :max="2"
              :aria-label="`${variant} ${color}`"
            >
              <Avatar v-for="text in people" :key="text" :text="text" />
            </AvatarGroup>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="size in avatarGroupSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <AvatarGroup :size="size" :max="3" aria-label="Members">
            <Avatar :image="ada" text="al" />
            <Avatar :image="grace" text="gh" />
            <Avatar text="at" />
            <Avatar text="kj" />
          </AvatarGroup>
        </div>
      </div>
    </section>

    <section>
      <h2>max: {{ max }} of {{ people.length }}</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" label="Less" @click="max--" />
        <Button size="sm" variant="outline" label="More" @click="max++" />
      </div>
      <AvatarGroup :max="max" color="primary" aria-label="Members">
        <Avatar v-for="text in people" :key="text" :text="text" />
      </AvatarGroup>
    </section>

    <section>
      <h2>loop and condition, max 3: does the count follow?</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          :label="owner ? 'Hide the owner' : 'Show the owner'"
          @click="owner = !owner"
        />
        <Button size="sm" variant="outline" label="Add" @click="members.push('new')" />
        <Button size="sm" variant="outline" label="Remove" @click="members.pop()" />
      </div>
      <AvatarGroup :max="3" aria-label="Members">
        <Avatar v-if="owner" text="me" variant="solid" color="primary" />
        <Avatar v-for="(text, index) in members" :key="index" :text="text" />
      </AvatarGroup>
    </section>

    <section>
      <h2>avatars</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>image, text and icon</h3>
          <AvatarGroup aria-label="Members">
            <Avatar :image="ada" />
            <Avatar text="gh" />
            <Avatar />
          </AvatarGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>own variant, own color, own size (ignored)</h3>
          <AvatarGroup variant="solid" color="success" size="lg" aria-label="Members">
            <Avatar text="al" variant="outline" />
            <Avatar text="gh" color="error" />
            <Avatar text="at" size="xs" />
          </AvatarGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>buttons: the focus outline shows whole</h3>
          <AvatarGroup color="primary" size="lg" aria-label="Members">
            <Avatar
              v-for="text in people"
              :key="text"
              as="button"
              :text="text"
              :aria-label="text"
            />
          </AvatarGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>inside a link: same look, no ring</h3>
          <AvatarGroup variant="solid" color="primary" aria-label="Members">
            <Avatar text="al" />
            <a href="#gh" class="flex"><Avatar text="gh" aria-label="Grace Hopper" /></a>
            <Avatar text="at" />
          </AvatarGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>in a line of text</h3>
          <p class="text-sm">
            Reviewed by
            <AvatarGroup size="xs" aria-label="Reviewers">
              <Avatar :image="ada" />
              <Avatar :image="grace" />
            </AvatarGroup>
            Ada and Grace
          </p>
        </div>
      </div>
    </section>

    <section>
      <h2>overflow slot</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>an avatar button that shows the rest</h3>
          <AvatarGroup :max="expanded ? undefined : 2" color="info" aria-label="Members">
            <Avatar v-for="text in people" :key="text" :text="text" />
            <template #overflow="{ count }">
              <Avatar
                as="button"
                variant="solid"
                :text="`+${count}`"
                :aria-label="`Show ${count} more`"
                @click="expanded = true"
              />
            </template>
          </AvatarGroup>
          <Button
            size="sm"
            variant="outline"
            class="w-fit"
            label="Collapse"
            @click="expanded = false"
          />
        </div>
        <div class="flex flex-col gap-2">
          <h3>another component: over the last avatar, no ring</h3>
          <AvatarGroup :max="2" size="lg" color="primary" aria-label="Members">
            <Avatar v-for="text in people" :key="text" :text="text" />
            <template #overflow="{ count }">
              <Button size="xs" color="warning" :label="`${count} more`" />
            </template>
          </AvatarGroup>
        </div>
      </div>
    </section>
  </main>
</template>
