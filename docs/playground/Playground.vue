<script setup lang="ts">
import { ref } from 'vue'
import { Avatar, Badge, Button, Card, FormField, Input } from '@nono/ui'

const showSlots = ref(true)

const cover =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120"><rect width="320" height="120" fill="#8b5cf6"/><circle cx="250" cy="35" r="55" fill="#c4b5fd"/></svg>',
  )
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Avatar</h1>

    <section>
      <h2>as</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>a with href: pressable</h3>
          <div class="flex items-center gap-3">
            <Avatar as="a" href="#" aria-label="Open Ada" text="AL" color="primary" />
            <Avatar as="a" href="#" aria-label="Open Ada" color="primary" variant="solid" />
            <Avatar as="a" href="#" aria-label="Open Ada" :image="cover" color="primary" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>button: pressable</h3>
          <div class="flex items-center gap-3">
            <Avatar as="button" type="button" aria-label="Open Ada" text="AL" color="primary" />
            <Avatar
              as="button"
              type="button"
              aria-label="Open Ada"
              color="primary"
              variant="solid"
            />
            <Avatar
              as="button"
              type="button"
              aria-label="Open Ada"
              :image="cover"
              color="primary"
            />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Avatar inside Button</h3>
          <div class="flex items-center gap-3">
            <Button
              square
              variant="plain"
              color="primary"
              aria-label="Open Ada"
              class="size-auto rounded-full border-0"
            >
              <Avatar text="AL" color="primary" />
            </Button>
            <Button
              square
              variant="plain"
              color="primary"
              aria-label="Open Ada"
              class="size-auto rounded-full border-0"
            >
              <Avatar variant="solid" color="primary" />
            </Button>
            <Button
              square
              variant="plain"
              color="primary"
              aria-label="Open Ada"
              class="size-auto rounded-full border-0"
            >
              <Avatar :image="cover" color="primary" />
            </Button>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>:as="Button": does not fit, Button adds its own box and background</h3>
          <div class="flex items-center gap-3">
            <Avatar :as="Button" aria-label="Open Ada" text="AL" color="primary" />
            <Avatar :as="Button" aria-label="Open Ada" color="primary" variant="solid" />
            <Avatar :as="Button" aria-label="Open Ada" :image="cover" color="primary" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>a without href: not pressable</h3>
          <Avatar as="a" text="AL" color="primary" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>disabled button: not pressable</h3>
          <Avatar
            as="button"
            type="button"
            disabled
            aria-label="Open Ada"
            text="AL"
            color="primary"
          />
        </div>
        <div class="flex flex-col gap-2">
          <h3>aria-disabled button and a: focusable, not pressable</h3>
          <div class="flex items-center gap-3">
            <Avatar
              as="button"
              type="button"
              aria-disabled="true"
              aria-label="Open Ada"
              text="AL"
              color="primary"
            />
            <Avatar
              as="a"
              href="#"
              aria-disabled="true"
              aria-label="Open Ada"
              text="AL"
              color="primary"
            />
          </div>
        </div>
      </div>
    </section>

    <h1 class="text-2xl font-semibold">Card</h1>

    <section>
      <h2>Label and description</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>Both, with content</h3>
          <Card label="Project" description="Updated 2 hours ago.">
            Twelve files changed since your last visit.
          </Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only label</h3>
          <Card label="Project">Twelve files changed.</Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only description</h3>
          <Card description="Updated 2 hours ago.">Twelve files changed.</Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only content: no header</h3>
          <Card>Twelve files changed.</Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only header: no content</h3>
          <Card label="Project" description="Updated 2 hours ago." />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Empty card</h3>
          <Card />
        </div>
      </div>
    </section>

    <section>
      <h2>Slots</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>media: no top padding</h3>
          <Card label="Cover" description="The image reaches the edges.">
            <template #media><img :src="cover" alt="" /></template>
            Content under the header.
          </Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>footer: no bottom padding</h3>
          <Card label="Invite your team" description="They get access right away.">
            <FormField label="Email"><Input /></FormField>
            <template #footer>
              <Button label="Send invite" />
              <Button label="Cancel" variant="outline" />
            </template>
          </Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>header: replaces label and description</h3>
          <Card label="Not shown">
            <template #header>
              <div class="flex items-center justify-between">
                <strong>Custom header</strong>
                <Badge label="New" />
              </div>
            </template>
            Content under a custom header.
          </Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>label and description slots</h3>
          <Card>
            <template #label>Deploy <em>production</em></template>
            <template #description>Read the <a href="#" class="underline">changelog</a>.</template>
            Content.
          </Card>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Slots added and removed after mounting</h3>
          <Button
            size="sm"
            variant="outline"
            class="w-fit"
            :label="showSlots ? 'Remove the slots' : 'Add the slots'"
            @click="showSlots = !showSlots"
          />
          <Card>
            <template v-if="showSlots" #media><img :src="cover" alt="" /></template>
            <template v-if="showSlots" #label>Toggled label</template>
            <template v-if="showSlots" #footer><Button label="Toggled footer" /></template>
            Content that stays.
          </Card>
        </div>
      </div>
    </section>

    <section>
      <h2>as</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>a with href: pressable</h3>
          <Card as="a" href="#" label="Documentation" description="Read the guides." />
        </div>
        <div class="flex flex-col gap-2">
          <h3>button: pressable</h3>
          <Card
            as="button"
            type="button"
            label="Create project"
            description="Start from scratch."
            class="text-start"
          />
        </div>
        <div class="flex flex-col gap-2">
          <h3>disabled button: not pressable</h3>
          <Card as="button" type="button" disabled label="Archived" class="text-start" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>a without href: not pressable</h3>
          <Card as="a" label="No link" description="No pointer or hover." />
        </div>
        <div class="flex flex-col gap-2">
          <h3>article</h3>
          <Card as="article" label="Release notes">Version 2.0 is out.</Card>
        </div>
      </div>
    </section>

    <section>
      <h2>ui and class</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <Card
          label="Styled"
          description="ui.header and ui.label, with a class on the root."
          class="border-primary"
          :ui="{
            header: () => ({ class: 'items-center text-center' }),
            label: () => ({ class: 'text-primary' }),
          }"
        >
          Content.
        </Card>
        <Card
          label="Tighter spacing"
          description="--card-spacing set on the root."
          class="[--card-spacing:--spacing(3)]"
        >
          Content.
          <template #footer><Button label="Save" size="sm" /></template>
        </Card>
      </div>
    </section>
  </main>
</template>
