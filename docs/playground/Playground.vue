<script setup lang="ts">
import { Checkbox, Icon, Input, Label, RadioGroup, Slider, Switch } from '@nono/ui'

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
]
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Label</h1>

    <section>
      <h2>label, and a slot in its place</h2>
      <Label label="Email" />
      <Label><Icon name="heart" size="sm" /> Favorite</Label>
    </section>

    <section>
      <h2>for: a press on the label reaches the control</h2>
      <div class="flex w-64 flex-col gap-2">
        <Label for="email" label="Email" />
        <Input id="email" />
      </div>
      <div class="flex items-center gap-2">
        <Checkbox id="news" />
        <Label for="news" label="Newsletter" />
      </div>
      <div class="flex w-64 flex-col gap-2">
        <Label for="volume" label="Volume" />
        <Slider id="volume" :default-value="40" />
      </div>
      <div class="flex flex-col gap-2">
        <Label for="plan" label="Plan" />
        <RadioGroup id="plan" :items="plans" />
      </div>
    </section>

    <section>
      <h2>Around the control</h2>
      <Label><Checkbox /> Newsletter</Label>
      <Label><Switch /> Dark mode</Label>
      <Label><Checkbox disabled /> A disabled control</Label>
    </section>

    <section>
      <h2>A long text, in 12rem</h2>
      <div class="flex w-48 flex-col gap-4 rounded-md border p-2">
        <Label label="A label longer than the box it is in" />
        <Label><Checkbox /> A label longer than the box it is in</Label>
      </div>
    </section>

    <section>
      <h2>A text with a link in it</h2>
      <Label>
        <Checkbox />
        <span>I accept the <a href="#terms" class="underline">terms</a> of use</span>
      </Label>
    </section>

    <section>
      <h2>In a line of text</h2>
      <p>Before <Label label="Email" /> after</p>
      <p>
        Before <Label><Checkbox /> Newsletter</Label> after
      </p>
    </section>

    <section>
      <h2>ui and attrs: both reach the root</h2>
      <Label label="Email" :ui="{ root: () => ({ class: 'text-lg' }) }" />
      <Label label="Email" title="A title" class="text-muted-foreground" />
    </section>
  </main>
</template>
