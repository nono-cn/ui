<script setup lang="ts">
import { ref } from 'vue'
import { Badge, Button, Card, cardVariantNames } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const upgrades = ref(0)
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Variants</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <Card
          v-for="variant in cardVariantNames"
          :key="variant"
          :variant="variant"
          :label="`${variant} card`"
          description="Billed monthly, cancel at any time."
        >
          Up to 10 members, shared projects and priority support.
          <template #footer>
            <Button label="Upgrade" size="sm" @click="upgrades++" />
          </template>
        </Card>
      </div>
      <p class="text-sm text-muted-foreground">Upgraded {{ upgrades }} times</p>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Actions and element</h2>
      <ul class="grid gap-4 sm:grid-cols-2">
        <Card
          as="li"
          variant="solid"
          label="Monthly revenue"
          description="Compared with the previous month."
        >
          <template #actions>
            <Badge label="+12%" variant="soft" color="success" />
          </template>
          <p class="text-2xl font-semibold">$48,250</p>
        </Card>
        <Card as="li" variant="subtle">
          <template #header>
            <span class="font-medium">Custom header slot</span>
          </template>
          Only the header and the body.
        </Card>
      </ul>
    </section>
  </main>
</template>
