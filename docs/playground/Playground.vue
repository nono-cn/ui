<script setup lang="ts">
import { ref, type Component } from 'vue'
import {
  Button,
  Checkbox,
  FormField,
  Input,
  Password,
  RadioGroup,
  Rating,
  SegmentedControl,
  Slider,
  Switch,
  Textarea,
} from '@nono/ui'

interface Control {
  name: string
  component: Component | string
  props?: Record<string, unknown>
  options?: string[]
}

interface Example {
  title: string
  props: Record<string, unknown>
}

const plans = [
  { value: 'hobby', label: 'Hobby' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
]

const controls: Control[] = [
  { name: 'Input', component: Input, props: { placeholder: 'you@example.com' } },
  { name: 'Textarea', component: Textarea, props: { placeholder: 'Tell us more' } },
  { name: 'Password', component: Password },
  { name: 'Checkbox', component: Checkbox },
  { name: 'Switch', component: Switch },
  { name: 'RadioGroup', component: RadioGroup, props: { items: plans } },
  { name: 'SegmentedControl', component: SegmentedControl, props: { items: plans } },
  { name: 'Rating', component: Rating },
  { name: 'Slider', component: Slider, props: { defaultValue: 40 } },
  { name: 'Native input', component: 'input', props: { placeholder: 'you@example.com' } },
  { name: 'Native textarea', component: 'textarea' },
  { name: 'Native select', component: 'select', options: ['Hobby', 'Pro', 'Team'] },
]

const label = 'Label'
const description = 'A description read with the control.'

const examples: Example[] = [
  { title: 'Label and description', props: { label, description } },
  { title: 'Hint', props: { label, hint: 'Optional', description } },
  { title: 'Error', props: { label, description, error: 'Something is wrong.' } },
  { title: 'Error without message', props: { label, description, error: true } },
  { title: 'Size xs', props: { label, description, size: 'xs' } },
  { title: 'Size xl', props: { label, description, size: 'xl' } },
]

const submitted = ref('nothing yet')

function submit(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  submitted.value = [...data.entries()].map(([key, value]) => `${key}=${String(value)}`).join(', ')
}
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">FormField</h1>

    <section v-for="control in controls" :key="control.name">
      <h2>{{ control.name }}</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="example in examples" :key="example.title" class="flex flex-col gap-2">
          <h3>{{ example.title }}</h3>
          <FormField v-bind="example.props">
            <select v-if="control.options" v-bind="control.props">
              <option v-for="option in control.options" :key="option">{{ option }}</option>
            </select>
            <component :is="control.component" v-else v-bind="control.props" />
          </FormField>
        </div>
      </div>
    </section>

    <section>
      <h2>In a form</h2>
      <h3>Each field gives its name to its control.</h3>
      <form class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2" @submit.prevent="submit">
        <FormField
          v-for="control in controls"
          :key="control.name"
          :label="control.name"
          :name="control.name.toLowerCase().replaceAll(' ', '-')"
        >
          <select v-if="control.options" v-bind="control.props" required>
            <option value="">Choose one</option>
            <option v-for="option in control.options" :key="option">{{ option }}</option>
          </select>
          <component :is="control.component" v-else v-bind="control.props" required />
        </FormField>
        <div class="flex gap-2 md:col-span-2">
          <Button type="submit" size="sm" label="Submit" />
          <Button type="reset" size="sm" variant="outline" label="Reset" />
        </div>
      </form>
      <p class="text-sm">Submitted: {{ submitted }}.</p>
    </section>
  </main>
</template>
