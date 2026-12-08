<script setup lang="ts">
import {
  fonts,
  resetTypography,
  typography,
  type DocsTypography,
} from '@docs/components/useDocsTheme'

type NumberKey = {
  [K in keyof DocsTypography]: DocsTypography[K] extends number ? K : never
}[keyof DocsTypography]

interface Slider {
  key: NumberKey
  label: string
  min: number
  max: number
  step: number
  unit?: string
}

const fontNames = Object.keys(fonts)

const fontFields = [
  { key: 'body', label: 'Body', options: ['Inherit', ...fontNames] },
  { key: 'heading', label: 'Heading', options: ['Inherit', ...fontNames] },
  { key: 'code', label: 'Code', options: ['Inherit', ...fontNames] },
] as const

const treatment: Slider[] = [
  { key: 'size', label: 'Size', min: 12, max: 20, step: 1, unit: 'px' },
  { key: 'spacing', label: 'Spacing', min: -0.05, max: 0.1, step: 0.01, unit: 'em' },
  { key: 'height', label: 'Height', min: 1, max: 2, step: 0.05 },
]

const weights: Slider[] = [
  { key: 'normal', label: 'Normal', min: 100, max: 900, step: 100 },
  { key: 'medium', label: 'Medium', min: 100, max: 900, step: 100 },
  { key: 'semibold', label: 'Semibold', min: 100, max: 900, step: 100 },
  { key: 'bold', label: 'Bold', min: 100, max: 900, step: 100 },
]
</script>

<template>
  <fieldset class="docs-neutral-picker docs-typography">
    <legend>Fonts</legend>
    <label v-for="field in fontFields" :key="field.key" class="docs-field">
      <span>{{ field.label }}</span>
      <select v-model="typography[field.key]">
        <option v-for="option in field.options" :key="option" :value="option">{{ option }}</option>
      </select>
    </label>
  </fieldset>

  <fieldset class="docs-neutral-picker docs-typography">
    <legend>Treatment</legend>
    <label v-for="slider in treatment" :key="slider.key" class="docs-field">
      <span>{{ slider.label }}</span>
      <input
        v-model.number="typography[slider.key]"
        type="range"
        :min="slider.min"
        :max="slider.max"
        :step="slider.step"
      />
      <output>{{ typography[slider.key] }}{{ slider.unit }}</output>
    </label>
    <label class="docs-field">
      <span>Uppercase</span>
      <input v-model="typography.uppercase" type="checkbox" role="switch" />
    </label>
  </fieldset>

  <fieldset class="docs-neutral-picker docs-typography">
    <legend>Weights</legend>
    <label v-for="slider in weights" :key="slider.key" class="docs-field">
      <span>{{ slider.label }}</span>
      <input
        v-model.number="typography[slider.key]"
        type="range"
        :min="slider.min"
        :max="slider.max"
        :step="slider.step"
      />
      <output>{{ typography[slider.key] }}</output>
    </label>
  </fieldset>

  <button type="button" class="docs-typography-reset" @click="resetTypography">
    Reset typography
  </button>
</template>
