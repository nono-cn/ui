<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox, Input, Label, RadioGroup, Slider, Switch } from '@nono/ui'

const label = ref('Email')
const defaultSlot = ref(false)

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
]
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Label</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          label
          <input v-model="label" class="rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          <input v-model="defaultSlot" type="checkbox" /> default slot
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <Label :label="label">
          <template v-if="defaultSlot" #default>Slot content</template>
        </Label>
      </div>
    </section>

    <section>
      <h2>examples</h2>
      <div class="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <section>
          <h3>for an input</h3>
          <div class="flex flex-col items-start gap-2">
            <Label for="label-email" label="Email" />
            <Input id="label-email" />
          </div>
        </section>

        <section>
          <h3>for a switch</h3>
          <div class="flex items-center gap-2">
            <Switch id="label-updates" />
            <Label for="label-updates" label="Email me product updates" />
          </div>
        </section>

        <section>
          <h3>for a radio group</h3>
          <div class="flex flex-col items-start gap-2">
            <Label for="label-plan" label="Plan" />
            <RadioGroup id="label-plan" :items="plans" default-value="pro" />
          </div>
        </section>

        <section>
          <h3>for a slider</h3>
          <div class="flex flex-col items-start gap-2">
            <Label for="label-volume" label="Volume" />
            <Slider id="label-volume" :default-value="75" />
          </div>
        </section>

        <section>
          <h3>default slot: a wrapped control and its text</h3>
          <div class="flex">
            <Label><Checkbox /> Accept terms and conditions</Label>
          </div>
        </section>
      </div>
    </section>
  </main>
</template>
