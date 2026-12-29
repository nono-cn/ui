<script setup lang="ts">
import { ref } from 'vue'
import { Icon, Input, Label } from '@nono/ui'

const label = ref('Email')
const checked = ref(false)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Label</h1>

    <section>
      <h2>props</h2>
      <label class="flex items-center gap-2 text-sm">
        label
        <input v-model="label" class="rounded border bg-background px-2 py-1" />
      </label>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Label :label="label" />
      </div>
    </section>

    <section>
      <h2>pressing it reaches its control</h2>
      <section>
        <h3>by its for</h3>
        <div class="flex w-72 flex-col gap-2">
          <Label label="Email" for="email" />
          <Input id="email" placeholder="ada@example.com" />
        </div>
      </section>
      <section>
        <h3>by wrapping it</h3>
        <Label><input v-model="checked" type="checkbox" /> Send me news: {{ checked }}</Label>
      </section>
    </section>

    <section>
      <h2>what it holds sits in a row, centered</h2>
      <Label>
        <span class="flex h-14 w-24 items-center justify-center border border-dashed">tall</span>
        Email
        <Icon name="check" size="sm" />
      </Label>
    </section>

    <section>
      <h2>as wide as its content, in a column that stretches its items</h2>
      <div class="flex w-72 flex-col gap-2 border border-dashed p-4">
        <Label label="Email" class="bg-muted" />
        <div class="bg-muted text-sm">A div beside it, stretched</div>
      </div>
    </section>

    <section>
      <h2>in a line of text</h2>
      <p class="text-sm">Fill in <Label label="Email" /> to go on</p>
    </section>

    <section>
      <h2>in the text color, inside a muted text</h2>
      <p class="text-sm text-muted-foreground">A muted text with a <Label label="label" /></p>
    </section>

    <section>
      <h2>slot</h2>
      <Label for="slot">
        Email <span class="font-normal text-muted-foreground">(optional)</span>
      </Label>
    </section>
  </main>
</template>
