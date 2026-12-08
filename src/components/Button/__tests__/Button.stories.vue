<script setup lang="ts">
import { Button, buttonSizes, buttonVariantNames } from '@nono/ui'
import { exampleColors } from '@docs/config/colors'
import { Part } from '@test/showcase/Part'
import Story from '@test/showcase/Story.vue'

const states: [string, string | undefined, Record<string, unknown>][] = [
  ['rest', undefined, {}],
  ['hover', 'hover', {}],
  ['active', 'active', {}],
  ['focus-visible', 'focus-visible', {}],
  ['disabled', undefined, { disabled: true }],
  ['disabled + hover', 'hover', { disabled: true }],
]
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["variant 'ghost'", { variant: 'ghost' }],
  ["size 'xxl'", { size: 'xxl' }],
]
const dot = {
  display: 'block',
  width: '100%',
  height: '100%',
  borderRadius: '9999px',
  background: 'currentColor',
}
</script>

<template>
  <Story v-for="variant in buttonVariantNames" :key="variant" :name="`Variant ${variant}`">
    <Part v-for="color in exampleColors" :key="color" :name="color">
      <Button label="Button" :variant="variant" :color="color" />
    </Part>
  </Story>

  <Story v-for="variant in buttonVariantNames" :key="variant" :name="`States ${variant}`">
    <Part v-for="[name, force, props] in states" :key="name" :name="name" :force="force">
      <Button label="Button" :variant="variant" v-bind="props" />
    </Part>
  </Story>

  <Story name="Sizes">
    <Part v-for="size in buttonSizes" :key="size" :name="size">
      <Button label="Button" icon="heart" trailing-icon="chevronDown" :size="size" />
    </Part>
  </Story>

  <Story name="Sizes label">
    <Part v-for="size in buttonSizes" :key="size" :name="size">
      <Button label="Button" :size="size" />
    </Part>
  </Story>

  <Story name="Sizes icon only">
    <Part v-for="size in buttonSizes" :key="size" :name="size">
      <Button icon="heart" :size="size" />
    </Part>
  </Story>

  <Story name="Content">
    <Part name="label">
      <Button label="Button" />
    </Part>
    <Part name="icon">
      <Button icon="heart" />
    </Part>
    <Part name="trailingIcon">
      <Button trailing-icon="chevronDown" />
    </Part>
    <Part name="icon + label">
      <Button label="Button" icon="heart" />
    </Part>
    <Part name="label + trailingIcon">
      <Button label="Button" trailing-icon="chevronDown" />
    </Part>
    <Part name="all">
      <Button label="Button" icon="heart" trailing-icon="chevronDown" />
    </Part>
    <Part name="label ''">
      <Button label="" icon="heart" />
    </Part>
  </Story>

  <Story name="Square">
    <Part name="icon">
      <Button icon="heart" />
    </Part>
    <Part name="icon, square false">
      <Button icon="heart" :square="false" />
    </Part>
    <Part name="label, square">
      <Button label="B" square />
    </Part>
  </Story>

  <Story name="Block">
    <Part name="block">
      <Button label="Button" icon="heart" block />
    </Part>
  </Story>

  <Story name="Slots">
    <Part name="#leading">
      <Button label="Button">
        <template #leading><span :style="dot" /></template>
      </Button>
    </Part>
    <Part name="#trailing">
      <Button label="Button">
        <template #trailing><span :style="dot" /></template>
      </Button>
    </Part>
    <Part name="default">
      <Button><strong>Slot</strong></Button>
    </Part>
    <Part name="#leading only">
      <Button>
        <template #leading><span :style="dot" /></template>
      </Button>
    </Part>
    <Part name="#leading + icon">
      <Button label="Button" icon="heart">
        <template #leading><span :style="dot" /></template>
      </Button>
    </Part>
    <Part name="#trailing + trailingIcon">
      <Button label="Button" trailing-icon="chevronDown">
        <template #trailing><span :style="dot" /></template>
      </Button>
    </Part>
    <Part name="default + label">
      <Button label="Button"><strong>Slot</strong></Button>
    </Part>
  </Story>

  <Story name="Long text">
    <Part name="long text">
      <Button
        label="A button with a much longer label than usual"
        icon="heart"
        trailing-icon="chevronDown"
      />
    </Part>
  </Story>

  <Story name="RTL">
    <Part name="rtl">
      <div dir="rtl">
        <Button label="زر" icon="heart" trailing-icon="chevronDown" />
      </div>
    </Part>
  </Story>

  <Story name="Fallbacks">
    <Part v-for="[name, props] in fallbacks" :key="name" :name="name">
      <Button label="Button" v-bind="props" />
    </Part>
  </Story>
</template>
