<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Status,
  themeColors,
  Toggle,
  toggleDefaults,
  toggleSizes,
  toggleVariantNames,
  type IconName,
  type ToggleSize,
  type ToggleVariant,
} from '@nono/ui'

const icons: (IconName | '')[] = ['', 'star', 'heart', 'chevronDown']

const label = ref('Bold')
const icon = ref<IconName | ''>('star')
const trailingIcon = ref<IconName | ''>('')
const variant = ref<ToggleVariant>(toggleDefaults.variant)
const activeVariant = ref<ToggleVariant>(toggleDefaults.activeVariant)
const color = ref<string>(toggleDefaults.color)
const activeColor = ref<string>(toggleDefaults.activeColor)
const size = ref<ToggleSize>(toggleDefaults.size)
const disabled = ref(false)
const isPressed = ref(false)
const showSlots = ref(true)
const toggle = ref<InstanceType<typeof Toggle>>()
const lastChange = ref('none')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Toggle</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_input:not([type])]:rounded [&_input:not([type])]:border [&_input:not([type])]:bg-background [&_input:not([type])]:px-2 [&_input:not([type])]:py-1 [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>label <input v-model="label" /></label>
        <label>
          icon
          <select v-model="icon">
            <option v-for="name in icons" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          trailingIcon
          <select v-model="trailingIcon">
            <option v-for="name in icons" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          variant
          <select v-model="variant">
            <option v-for="name in toggleVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          activeVariant
          <select v-model="activeVariant">
            <option v-for="name in toggleVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          color
          <select v-model="color">
            <option v-for="token in themeColors" :key="token">{{ token }}</option>
          </select>
        </label>
        <label>
          activeColor
          <select v-model="activeColor">
            <option v-for="token in themeColors" :key="token">{{ token }}</option>
          </select>
        </label>
        <label>
          size
          <select v-model="size">
            <option v-for="name in toggleSizes" :key="name">{{ name }}</option>
          </select>
        </label>
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="isPressed" type="checkbox" /> v-model</label>
      </div>
      <div class="flex items-center gap-4 rounded-lg border border-dashed p-10 text-sm">
        <Toggle
          ref="toggle"
          v-model="isPressed"
          :label="label"
          :icon="icon || undefined"
          :trailing-icon="trailingIcon || undefined"
          :variant="variant"
          :active-variant="activeVariant"
          :color="color"
          :active-color="activeColor"
          :size="size"
          :disabled="disabled"
          @pressed-change="(value, { reason }) => (lastChange = `${value}, ${reason}`)"
        />
        <span>{{ isPressed ? 'true: activeVariant, activeColor' : 'false: variant, color' }}</span>
      </div>
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <Button label="toggle()" size="sm" variant="outline" @click="toggle?.toggle()" />
        <Button
          label="setPressed(true)"
          size="sm"
          variant="outline"
          @click="toggle?.setPressed(true)"
        />
        <Button label="focus()" size="sm" variant="outline" @click="toggle?.focus()" />
        <span>pressedChange: {{ lastChange }}</span>
      </div>
    </section>

    <section>
      <h2>not pressed: variant and color</h2>
      <div v-for="name in toggleVariantNames" :key="name" class="flex flex-wrap items-center gap-3">
        <h3 class="w-16">{{ name }}</h3>
        <Toggle
          v-for="token in themeColors"
          :key="token"
          icon="star"
          :label="token"
          :variant="name"
          :color="token"
        />
      </div>
    </section>

    <section>
      <h2>pressed: activeVariant and activeColor</h2>
      <div v-for="name in toggleVariantNames" :key="name" class="flex flex-wrap items-center gap-3">
        <h3 class="w-16">{{ name }}</h3>
        <Toggle
          v-for="token in themeColors"
          :key="token"
          icon="star"
          :label="token"
          :active-variant="name"
          :active-color="token"
          default-value
        />
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div v-for="name in toggleSizes" :key="name" class="flex flex-wrap items-center gap-3">
        <Toggle :size="name" :label="name" />
        <Toggle :size="name" :label="name" icon="star" trailing-icon="chevronDown" />
        <Toggle :size="name" icon="star" aria-label="Star" />
      </div>
    </section>

    <section>
      <h2>square</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Toggle label="B" square />
        <Toggle icon="star" aria-label="Star" :square="false" />
      </div>
    </section>

    <section>
      <h2>disabled</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Toggle label="Not pressed" disabled />
        <Toggle label="Pressed" disabled default-value />
        <Toggle label="Focusable" disabled focusable-when-disabled />
      </div>
    </section>

    <section>
      <h2>Slots</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col items-start gap-2">
          <h3>default: receives pressed</h3>
          <Toggle icon="heart">
            <template #default="{ pressed }">{{ pressed ? 'Following' : 'Follow' }}</template>
          </Toggle>
        </div>
        <div class="flex flex-col items-start gap-2">
          <h3>leading and trailing: receive pressed</h3>
          <Toggle label="Live">
            <template #leading="{ pressed }">
              <Status :color="pressed ? 'success' : 'neutral'" :pulse="pressed" />
            </template>
            <template #trailing="{ pressed }">{{ pressed ? 1 : 0 }}</template>
          </Toggle>
        </div>
        <div class="flex flex-col items-start gap-2">
          <h3>Slots added and removed after mounting</h3>
          <Button
            size="sm"
            variant="outline"
            :label="showSlots ? 'Remove the slots' : 'Add the slots'"
            @click="showSlots = !showSlots"
          />
          <Toggle icon="star" aria-label="Star">
            <template v-if="showSlots" #default>Star</template>
            <template v-if="showSlots" #trailing>1</template>
          </Toggle>
        </div>
      </div>
    </section>

    <section>
      <h2>ui and class</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Toggle
          label="Styled"
          icon="star"
          trailing-icon="chevronDown"
          class="rounded-full"
          :ui="{
            leading: () => ({ class: 'text-warning' }),
            label: () => ({ class: 'italic' }),
            trailing: () => ({ class: 'opacity-50' }),
          }"
        />
      </div>
    </section>
  </main>
</template>
