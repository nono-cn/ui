<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  ButtonGroup,
  buttonSizes,
  buttonVariantNames,
  themeColors,
  type ButtonSize,
  type ButtonVariant,
} from '@nono/ui'

const label = ref('Button')
const variant = ref<ButtonVariant>('solid')
const color = ref('primary')
const size = ref<ButtonSize>('md')
const square = ref<boolean>()
const icon = ref(true)
const trailingIcon = ref(false)
const block = ref(false)
const disabled = ref(false)
const focusableWhenDisabled = ref(false)
const pending = ref(false)
const clicks = ref(0)

const toggles = { icon, trailingIcon, block, disabled, focusableWhenDisabled, pending }

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 2000))

const click = () => {
  clicks.value++
  return pending.value ? save() : undefined
}
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Button</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          label
          <input v-model="label" class="rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          variant
          <select v-model="variant" class="rounded border bg-background px-2 py-1">
            <option v-for="option in buttonVariantNames" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          color
          <select v-model="color" class="rounded border bg-background px-2 py-1">
            <option v-for="option in themeColors" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          size
          <select v-model="size" class="rounded border bg-background px-2 py-1">
            <option v-for="option in buttonSizes" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          square
          <select v-model="square" class="rounded border bg-background px-2 py-1">
            <option :value="undefined">not given</option>
            <option :value="true">true</option>
            <option :value="false">false</option>
          </select>
        </label>
        <label v-for="(toggle, name) in toggles" :key="name" class="flex items-center gap-2">
          <input v-model="toggle.value" type="checkbox" />
          {{ name === 'pending' ? 'onClick returns a promise' : name }}
        </label>
      </div>
      <div class="flex flex-col items-center gap-3 rounded-lg border border-dashed p-10">
        <Button
          :label="label"
          :aria-label="label || 'Button'"
          :variant="variant"
          :color="color"
          :size="size"
          :square="square"
          :icon="icon ? 'heart' : undefined"
          :trailing-icon="trailingIcon ? 'chevronDown' : undefined"
          :block="block"
          :disabled="disabled"
          :focusable-when-disabled="focusableWhenDisabled"
          @click="click"
        />
        <p class="text-sm text-muted-foreground">onClick: {{ clicks }}</p>
      </div>
    </section>

    <section>
      <h2>variants and colors</h2>
      <section v-for="option in buttonVariantNames" :key="option">
        <h3>{{ option }}</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Button
            v-for="name in themeColors"
            :key="name"
            :variant="option"
            :color="name"
            :label="name"
          />
        </div>
      </section>
    </section>

    <section>
      <h2>sizes</h2>
      <section>
        <h3>label</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Button v-for="option in buttonSizes" :key="option" :size="option" :label="option" />
        </div>
      </section>
      <section>
        <h3>label and icons</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Button
            v-for="option in buttonSizes"
            :key="option"
            :size="option"
            :label="option"
            icon="heart"
            trailing-icon="chevronDown"
          />
        </div>
      </section>
      <section>
        <h3>an icon alone, square on its own</h3>
        <div class="flex flex-wrap items-center gap-3">
          <Button
            v-for="option in buttonSizes"
            :key="option"
            :size="option"
            :aria-label="`Add, ${option}`"
            icon="plus"
          />
        </div>
      </section>
    </section>

    <section>
      <h2>states</h2>
      <div class="grid items-start gap-x-12 gap-y-6 md:grid-cols-2">
        <section>
          <h3>disabled</h3>
          <div class="flex flex-wrap items-center gap-3">
            <Button
              v-for="option in buttonVariantNames"
              :key="option"
              :variant="option"
              :label="option"
              disabled
            />
          </div>
        </section>
        <section>
          <h3>pending for two seconds, press them</h3>
          <div class="flex flex-wrap items-center gap-3">
            <Button label="Save" pending-announcement="Saving" @click="save" />
            <Button label="Save" icon="check" variant="outline" @click="save" />
            <Button aria-label="Save" icon="check" variant="soft" @click="save" />
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>centered, with block</h2>
      <Button block label="Button" />
      <Button block label="Button" icon="heart" variant="outline" />
      <Button block label="Button" icon="heart" trailing-icon="chevronDown" variant="soft" />
    </section>

    <section>
      <h2>slots</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Button>Default <strong>slot</strong></Button>
        <Button label="Leading">
          <template #leading>★</template>
        </Button>
        <Button label="Trailing" variant="outline">
          <template #trailing>★</template>
        </Button>
        <Button label="Loading, press it" variant="soft" @click="save">
          <template #loading>…</template>
        </Button>
      </div>
    </section>

    <section>
      <h2>in a ButtonGroup</h2>
      <section>
        <h3>the group's size, sm, over the xl of the first one</h3>
        <ButtonGroup size="sm" aria-label="Edit">
          <Button variant="outline" size="xl" label="Copy" />
          <Button variant="outline" label="Paste" />
          <Button variant="outline" icon="chevronDown" aria-label="More" />
        </ButtonGroup>
      </section>
    </section>
  </main>
</template>
